#include "room.h"
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cstdint>
#include <string>
#include <algorithm>
struct V { float x, y, z; };
static V operator+(V a, V b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
static V operator-(V a, V b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
static V operator*(V a, float s) { return {a.x * s, a.y * s, a.z * s}; }
static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static V cross(V a, V b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static V unit(V a) { return a * (1 / std::sqrt(dot(a, a))); }
static const int M = 128;
alignas(64) static float X0[M], Y0[M], Z0[M], X1[M], Y1[M], Z1[M];
static int N;
struct Rng { uint64_t s; float f() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return (s >> 40) * (1.0f / 16777216.0f); } };
static float cast(V o, V d, int &id) {
  float ix = 1 / d.x, iy = 1 / d.y, iz = 1 / d.z;
  alignas(64) float t[M];
  for (int i = 0; i < N; i++) {
    float a = (X0[i] - o.x) * ix, b = (X1[i] - o.x) * ix, c = (Y0[i] - o.y) * iy, e = (Y1[i] - o.y) * iy, g = (Z0[i] - o.z) * iz, h = (Z1[i] - o.z) * iz;
    float n = std::max(std::max(std::min(a, b), std::min(c, e)), std::min(g, h));
    float f = std::min(std::min(std::max(a, b), std::max(c, e)), std::max(g, h));
    t[i] = (n < f && n > 1e-4f) ? n : 1e9f;
  }
  float best = 1e9f; id = -1;
  for (int i = 0; i < N; i++) if (t[i] < best) { best = t[i]; id = i; }
  return best;
}
static bool blocked(V o, V d) { int id; return cast(o, d, id) < 1e8f; }
static V normal(V p, int i) {
  float m = 1e9f; V n{0, 1, 0};
  auto k = [&](float v, V q) { v = std::fabs(v); if (v < m) { m = v; n = q; } };
  k(p.x - X0[i], {-1, 0, 0}); k(p.x - X1[i], {1, 0, 0}); k(p.y - Y0[i], {0, -1, 0}); k(p.y - Y1[i], {0, 1, 0}); k(p.z - Z0[i], {0, 0, -1}); k(p.z - Z1[i], {0, 0, 1});
  return n;
}
static V sun(float t) {
  V a{1.55f, -0.30f, -2.05f}, b{2.35f, -0.86f, -1.62f}, c{2.45f, -1.75f, -0.55f};
  V q = a * ((1 - t) * (1 - t)) + (b * 2 - (a + c) * 0.5f) * (2 * t * (1 - t)) + c * (t * t);
  return unit(q);
}
static bool window(V p, V tosun) {
  if (tosun.x >= 0 || p.x < -2.34f) return false;
  float s = (-2.375f - p.x) / tosun.x;
  float y = p.y + tosun.y * s, z = p.z + tosun.z * s;
  return y > 0.78f && y < 2.17f && z > -0.58f && z < 1.14f;
}
static V cosine(V n, Rng &r) {
  float a = 6.2831853f * r.f(), z = 1 - 2 * r.f(), q = std::sqrt(std::max(0.f, 1 - z * z));
  V d = n + V{q * std::cos(a), q * std::sin(a), z};
  float l = dot(d, d);
  return l < 1e-8f ? n : d * (1 / std::sqrt(l));
}
static float sky(V o, V d) {
  float s = (-2.375f - o.x) / d.x;
  bool win = d.x < 0 && s > 0 && [&] { float y = o.y + d.y * s, z = o.z + d.z * s; return y > 0.78f && y < 2.17f && z > -0.58f && z < 1.14f; }();
  if (win) return 3.2f;
  return 0.62f + 0.5f * std::max(0.f, d.y) + 0.25f * std::max(0.f, d.z);
}
static const float ALB = 0.82f;
static const int K = 8;
static void gather(V p, V n, Rng &r, const V *suns, float *out) {
  float thr = 1;
  V o = p + n * 1e-3f;
  for (int b = 0; b < 5; b++) {
    V d = cosine(n, r); int id;
    float t = cast(o, d, id);
    if (id < 0) { out[0] += thr * sky(o, d); return; }
    V q = o + d * t; n = normal(q, id); o = q + n * 1e-3f;
    thr *= ALB;
    for (int k = 0; k < K; k++) {
      V l = suns[k] * -1; float c = dot(n, l);
      if (c > 0 && window(o, l) && !blocked(o, l)) out[1 + k] += thr * c;
    }
  }
}
int main(int argc, char **argv) {
  auto boxes = room(); N = boxes.size();
  for (int i = 0; i < N; i++) { X0[i] = boxes[i].lo[0]; Y0[i] = boxes[i].lo[1]; Z0[i] = boxes[i].lo[2]; X1[i] = boxes[i].hi[0]; Y1[i] = boxes[i].hi[1]; Z1[i] = boxes[i].hi[2]; }
  if (argc < 2 || (std::string(argv[1]) != "boxes" && argc != 15)) { fprintf(stderr, "usage: light boxes | light maps|view WIDTH HEIGHT SAMPLES eyeX eyeY eyeZ aimX aimY aimZ DEGREES shiftX shiftY NAME\n"); return 64; }
  std::string mode = argv[1];
  V suns[K]; for (int k = 0; k < K; k++) suns[k] = sun(k / float(K - 1));
  if (mode == "boxes") { printf("[\n"); for (int i = 0; i < N; i++) { auto &b = boxes[i]; printf("  [%g, %g, %g, %g, %g, %g]%s\n", b.lo[0], b.lo[1], b.lo[2], b.hi[0], b.hi[1], b.hi[2], i + 1 < N ? "," : ""); } printf("]\n"); return 0; }
  int W = atoi(argv[2]), H = atoi(argv[3]), spp = atoi(argv[4]);
  V eye{(float)atof(argv[5]), (float)atof(argv[6]), (float)atof(argv[7])}, aim{(float)atof(argv[8]), (float)atof(argv[9]), (float)atof(argv[10])};
  float fov = atof(argv[11]), sx = atof(argv[12]), sy = atof(argv[13]); const char *name = argv[14];
  V back = unit(eye - aim), right = unit(cross({0, 1, 0}, back)), up = cross(back, right);
  float h = std::tan(fov * 0.5f * 3.14159265f / 180);
  std::vector<float> img(size_t(W) * H * (1 + K));
#pragma omp parallel for schedule(dynamic, 2)
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
    Rng r{(uint64_t(y) * W + x + 1) * 0x9E3779B97F4A7C15ull}; r.f(); r.f(); r.f();
    float a[1 + K] = {};
    for (int s = 0; s < spp; s++) {
      float u = ((x + r.f()) / W * 2 - 1) * h * W / H + sx, v = (1 - (y + r.f()) / H * 2) * h + sy; int id;
      V d = unit(right * u + up * v - back);
      float t = cast(eye, d, id);
      if (id < 0) { a[0] += 1; continue; }
      V p = eye + d * t; gather(p, normal(p, id), r, suns, a);
    }
    for (int k = 0; k <= K; k++) img[(size_t(y) * W + x) * (1 + K) + k] = a[k] / spp;
  }
  if (mode == "maps") {
    std::vector<int> ids(size_t(W) * H); std::vector<V> ns(size_t(W) * H), ps(size_t(W) * H);
#pragma omp parallel for
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
      float u = ((x + .5f) / W * 2 - 1) * h * W / H + sx, v = (1 - (y + .5f) / H * 2) * h + sy; int id; V d = unit(right * u + up * v - back); float t = cast(eye, d, id); size_t i = size_t(y) * W + x;
      ids[i] = id; ps[i] = eye + d * t; ns[i] = id < 0 ? V{0, 0, 0} : normal(ps[i], id);
    }
    for (int step : {1, 2, 4, 8, 3}) {
      std::vector<float> nx(img.size());
#pragma omp parallel for schedule(dynamic, 8)
      for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
        size_t i = size_t(y) * W + x; float s[1 + K] = {}, ws = 0; const float g[5] = {1, 4, 6, 4, 1};
        bool edge = false;
        for (int b = -1; b <= 1 && !edge; b++) for (int a = -1; a <= 1; a++) { int xx = std::clamp(x + a, 0, W - 1), yy = std::clamp(y + b, 0, H - 1); size_t j = size_t(yy) * W + xx; if (ids[j] != ids[i] || dot(ns[j], ns[i]) < .9f) { edge = true; break; } }
        if (edge && step > 1) { for (int k = 0; k <= K; k++) nx[i * (1 + K) + k] = img[i * (1 + K) + k]; continue; }
        if (edge) { for (int k = 0; k <= K; k++) nx[i * (1 + K) + k] = img[i * (1 + K) + k]; continue; }
        for (int b = -2; b <= 2; b++) for (int a = -2; a <= 2; a++) {
          int xx = x + a * step, yy = y + b * step; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; size_t j = size_t(yy) * W + xx;
          if (ids[j] != ids[i] || dot(ns[j], ns[i]) < .9f) continue;
          V q = ps[j] - ps[i]; float da = (img[j * (1 + K)] - img[i * (1 + K)]) / (0.05f + img[i * (1 + K)]);
          float w = g[a + 2] * g[b + 2] * std::exp(-dot(q, q) * 220.f - da * da * 120.f);
          for (int k = 0; k <= K; k++) s[k] += img[j * (1 + K) + k] * w; ws += w;
        }
        for (int k = 0; k <= K; k++) nx[i * (1 + K) + k] = s[k] / ws;
      }
      img.swap(nx);
    }
    for (int m = 0; m < 3; m++) {
      FILE *o = fopen((std::string(name) + "-" + char('0' + m) + ".ppm").c_str(), "wb"); fprintf(o, "P6 %d %d 255\n", W, H); std::vector<unsigned char> px(size_t(W) * H * 3); Rng r{12345};
      for (size_t i = 0; i < size_t(W) * H; i++) for (int j = 0; j < 3; j++) { float v = img[i * (1 + K) + m * 3 + j] * (m == 0 && j == 0 ? 0.55f : 2.2f); px[i * 3 + j] = (unsigned char)std::min(255.f, std::sqrt(std::max(0.f, std::min(1.f, v))) * 254 + r.f()); }
      fwrite(px.data(), 1, px.size(), o); fclose(o);
    }
    return 0;
  }
  FILE *f;
  for (int t = 0; t < 4; t++) {
    float tt = t / 3.f; f = fopen((std::string(name) + "-" + char('0' + t) + ".ppm").c_str(), "wb"); fprintf(f, "P6 %d %d 255\n", W, H);
    std::vector<unsigned char> px(size_t(W) * H * 3); V base = sun(tt);
#pragma omp parallel for schedule(dynamic, 2)
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
      Rng r{(uint64_t(y) * W + x + 7) * 0x9E3779B97F4A7C15ull}; r.f(); r.f(); float c[3] = {}; const int S = 96;
      for (int s = 0; s < S; s++) {
        float u = ((x + r.f()) / W * 2 - 1) * h * W / H + sx, v = (1 - (y + r.f()) / H * 2) * h + sy; int id; V d = unit(right * u + up * v - back); float q = cast(eye, d, id); if (id < 0) continue;
        V p = eye + d * q, n = normal(p, id); p = p + n * 1e-3f;
        float w = r.f(), hue = w * 5.0f; float col[3] = {std::max(0.f, std::min(1.f, std::fabs(hue - 3) - 1)), std::max(0.f, std::min(1.f, 2 - std::fabs(hue - 2))), std::max(0.f, std::min(1.f, 2 - std::fabs(hue - 4)))};
        float spread = (w - 0.5f) * 0.052f, g = 6.2831853f * r.f(), e = 0.0075f * std::sqrt(r.f());
        V l = base * -1, side = unit(cross(l, {0, 1, 0})), top = cross(side, l); l = unit(l + side * (spread + e * std::cos(g)) + top * (spread * 0.35f + e * std::sin(g)));
        float k = dot(n, l); if (k > 0 && window(p, l) && !blocked(p, l)) { c[0] += col[0] * k * 2.0f; c[1] += col[1] * k * 2.5f; c[2] += col[2] * k * 2.5f; }
      }
      float *a = &img[(size_t(y) * W + x) * (1 + K)]; float kk = tt * (K - 1); int k0 = std::min(int(kk), K - 2); float bounce = a[1 + k0] * (1 - kk + k0) + a[2 + k0] * (kk - k0);
      for (int j = 0; j < 3; j++) { float l = a[0] * 0.70f + bounce * 1.3f + c[j] / S * 1.0f; l = 1 - std::exp(-l * 1.9f); px[(size_t(y) * W + x) * 3 + j] = (unsigned char)(std::min(1.f, std::pow(l, 1 / 2.2f)) * 255); }
    }
    fwrite(px.data(), 1, px.size(), f); fclose(f);
  }
}
