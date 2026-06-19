#version 300 es
/*
    "Glitch" by @XorDev

    Tweet: twitter.com/XorDev/status/1584603104292769792
    Twigl: t.co/C60Z76weG4

    <300 chars playlist: https://www.shadertoy.com/playlist/fXlGDN
    -3 Thanks to FabriceNeyret2
*/

precision highp float;

uniform vec3 iResolution;
uniform float iTime;
uniform sampler2D iChannel0;

out vec4 fragColor;

#define N(x) texture(iChannel0, (x) / 64.0).r

void mainImage(out vec4 O, vec2 I) {
    O -= O;
    vec2 r = iResolution.xy, c;

    for (float i = -1.0; i < 1.0; i += 0.02)
        c = (I + I - r) / r.y / (0.4 + i / 1e2),
        O += ceil(cos((c * mat2(cos(ceil(N(c /= (0.1 + N(c))) * 8.0) * 0.785 + vec4(0.0, 33.0, 11.0, 0.0)))).x /
        N(N(c) + ceil(c) + iTime))) *
        vec4(1.0 + i, 2.0 - abs(i + i), 1.0 - i, 1.0) / 1e2;
}

void main() {
    mainImage(fragColor, gl_FragCoord.xy);
}
