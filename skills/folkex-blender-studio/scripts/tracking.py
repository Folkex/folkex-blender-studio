# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Relative camera motion from checked optical flow, for a single continuous shot."""
import math

import cv2
import numpy as np


def solve(a, b, weight, center):
    # Fit translation, roll and radial expansion. Limit the leverage of very close points.
    x, y = (a-center).T
    radial = np.minimum(6., 7*(1-weight)/np.maximum(weight, .06))
    lateral = np.ptp(radial) > .35
    if not lateral:
        radial = np.ones_like(radial)
    one, zero = np.ones_like(x), np.zeros_like(x)
    axes = np.stack([np.stack((one, zero, -y, x*radial, radial, zero), axis=1),
                     np.stack((zero, one, x, y*radial, zero, radial), axis=1)], axis=1)
    if not lateral:
        axes = axes[:, :, :4]
    obs = b-a
    weights = np.ones(len(a))
    for _ in range(6):
        w = np.sqrt(weights)[:, None, None]
        fit = np.linalg.lstsq((axes*w).reshape(-1, axes.shape[-1]), (obs*w[:, :, 0]).ravel(), rcond=None)[0]
        residual = np.linalg.norm(axes @ fit-obs, axis=1)
        scale = np.clip(np.median(residual)*2.5, .7, 3.)
        weights = 1/(1+(residual/scale)**2)**2
    return fit[:4], residual


class Track:
    def __init__(self, width, height, horizon):
        self.scale = min(1., 720/width, 540/height)
        self.size = tuple(max(2, round(n*self.scale)) for n in (width, height))
        self.center = np.array([self.size[0]*.5, self.size[1]*horizon])
        self.prev = None
        self.last = None
        self.pose = np.zeros(4)
        self.velocity = 0.
        self.log = []
        self.points = None

    def step(self, rgb, depth, seconds):
        thumb = cv2.resize(rgb, self.size, interpolation=cv2.INTER_AREA)
        gray = cv2.cvtColor(thumb, cv2.COLOR_RGB2GRAY)
        z = cv2.resize(depth, self.size, interpolation=cv2.INTER_AREA)
        prev = self.prev
        dt = 0. if self.last is None else seconds-self.last
        self.prev, self.last = (gray, z), seconds
        self.points = None
        count, good, error = 0, 0, None
        status = "start" if prev is None else "hold"
        if prev is not None:
            old, old_z = prev
            corners = cv2.goodFeaturesToTrack(old, maxCorners=600, qualityLevel=.003,
                                               minDistance=8, blockSize=5)
            if corners is not None and len(corners) >= 15:
                lk = dict(winSize=(19, 19), maxLevel=3,
                          criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 20, .02))
                moved, valid, _ = cv2.calcOpticalFlowPyrLK(old, gray, corners, None, **lk)
                back, check, _ = cv2.calcOpticalFlowPyrLK(gray, old, moved, None, **lk)
                inside = ((moved >= 0) & (moved < self.size)).all(axis=2)
                keep = (valid & check & inside & (np.linalg.norm(back-corners, axis=2)<.8)).ravel().astype(bool)
                a = corners[keep, 0].astype(np.float64)
                b = moved[keep, 0].astype(np.float64)
                count = len(a)
                if count >= 15:
                    weight = old_z[a[:, 1].astype(int), a[:, 0].astype(int)]
                    delta, residual = solve(a, b, weight, self.center)
                    mask = residual <= 1.8
                    good = int(mask.sum())
                    error = float(np.median(residual)/self.scale)
                    self.points = (a, b, mask)
                    if (good >= max(12, count*.43) and np.ptp(a[mask, 0]) > self.size[0]*.25
                            and np.linalg.norm(delta[:2]) < min(self.size)*.12
                            and abs(delta[2]) < .1 and abs(delta[3]) < .15):
                        status = "tracked"
                        alpha = -math.expm1(-dt/.22)
                        self.velocity += alpha*(np.clip(delta[3]/dt, -.8, .8)-self.velocity)
                        # During sustained travel the static features leave the frame.
                        # Re-anchor the orientation offsets over local travel to contain drift.
                        self.pose[:3] *= math.exp(-3.2*abs(self.velocity)*dt)
                        self.pose[:2] += delta[:2]/self.size
                        self.pose[2] += delta[2]
                        self.pose[3] += self.velocity*dt
        if status == "hold":
            self.velocity = 0.
        self.log.append([seconds, status, count, good, error, *self.pose, self.velocity])
        return (*self.pose, self.velocity)

    def overlay(self, rgb):
        out = rgb.copy()
        rows = self.log[-1]
        if self.points is not None:
            a, b, mask = self.points
            for start, end, ok in zip(a, b, mask):
                if ok:
                    p = tuple(np.rint(end/self.scale).astype(int))
                    tail = tuple(np.rint((end+4*(start-end))/self.scale).astype(int))
                    cv2.line(out, tail, p, (12, 42, 58), 3, cv2.LINE_AA)
                    cv2.line(out, tail, p, (76, 237, 206), 1, cv2.LINE_AA)
                    cv2.circle(out, p, 2, (255, 197, 67), -1, cv2.LINE_AA)
        h, w = out.shape[:2]
        size = min(w/1150, .77)
        label = f"{rows[1].upper()}    {rows[3]} / {rows[2]} INLIERS    |    FLOW x4"
        cv2.rectangle(out, (0, 0), (w, int(h*.078)), (13, 25, 38), -1)
        cv2.putText(out, label, (int(.018*w), int(.055*h)), cv2.FONT_HERSHEY_SIMPLEX,
                    size, (235, 245, 250), 1, cv2.LINE_AA)
        return out
