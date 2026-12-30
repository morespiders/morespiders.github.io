// Header: animated contour lines
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 res, mouse;   // canvas size and pointer, in pixels
uniform float time;        // seconds
uniform vec3 bg, ink;      // --bg and --accent from style.css

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
             mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y);
}
void main(){
  vec2 uv = gl_FragCoord.xy / res.y;
  float h = noise(uv*2.5 + time*.08) + .5*noise(uv*5. - time*.11);
  h += .5 * exp(-12. * distance(uv, mouse/res.y));
  float v = h * 12.;
  float line = 1. - smoothstep(0., 1.5, abs(fract(v - .5) - .5) / fwidth(v));
  gl_FragColor = vec4(mix(bg, ink, line), 1.);
}
