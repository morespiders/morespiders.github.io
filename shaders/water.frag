// Water example: layered waves plus a ripple under the pointer
precision highp float;
uniform vec2 res, mouse;
uniform float time;
uniform vec3 bg, ink;

void main(){
  vec2 uv = gl_FragCoord.xy / res.y;
  vec2 p = uv * 6.;
  for (int i = 1; i < 5; i++) {
    float f = float(i);
    p += vec2(sin(p.y*.9 + time*.6 + f), cos(p.x*.8 - time*.5 + f)) / f;
  }
  float wave = .5 + .5*sin(p.x + p.y);
  float d = distance(uv, mouse/res.y);
  wave += .5 * sin(d*60. - time*6.) * exp(-d*7.);
  gl_FragColor = vec4(mix(ink, bg, smoothstep(0., 1.1, wave)), 1.);
}
