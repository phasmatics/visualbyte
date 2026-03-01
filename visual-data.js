(function initVisualData(global) {
  const builtinPresets = [
    { name: "01 Checker XOR", expr: "(((x*123451 + y*12345661 + t*22223) >>> 21) & 255) ^ ((x + t & y + t * x) & 255)" },
    { name: "02 Maze", expr: "((sin((x+t)*0.01)+sin((y-t> x &7)*0.01)+sin((y^y&t)*0.24))*2.33+0.2)*255" },
    { name: "03 Ripple (bit)", expr: "((sin((x+t)*0.04)+sin((y-t)*2)+cos((x+y*cos(0.01*t))*0.05))|(t/16&4)*0.1+2)*255" },
    { name: "04 Plasma (gray)", expr: "((sin((x+t)*0.08)+sin((y-t)*0.08)+sin((x+y+t)*0.04))*0.33+0.5)*255" },
    { name: "05 Plasma (smooth)", expr: "((sin(x*0.05+tSmooth*0.5)+sin(y*0.05-tSmooth*0.3)+sin((x+y)*0.03+tSmooth*0.2))*0.33+0.5)*255" },
    { name: "06 Blocks (gray)", expr: "(((x + (t>>1)) & 31) < 16 ? 200 : 30) + (((y + (t>>2)) & 31) < 16 ? 55 : 0)" },
    { name: "07 Scanline Noise (gray)", expr: "(((x*1103515245 + y*12345 + t*1013904223) >>> 16) & 255) ^ ((y + t) & 255)" }
  ];

  const defaultParamDefs = [
    { key: "freq", min: 0.001, max: 0.25, step: 0.001, value: 0.05 },
    { key: "amp", min: 0, max: 127, step: 1, value: 63 },
    { key: "phase", min: -12.56, max: 12.56, step: 0.01, value: 0 }
  ];

  const builtinTemplates = [
    {
      id: "tpl_plasma",
      name: "Plasma (Params)",
      expr: "(sin(x*params.freq+tSmooth*params.speed+params.phase)+sin(y*params.freq-tSmooth*params.speed+params.phase)+sin((x+y)*params.mix+tSmooth*params.speed*0.6))*params.amp+128",
      paramDefs: [
        { key: "freq", min: 0.002, max: 0.2, step: 0.001, value: 0.04 },
        { key: "speed", min: 0.05, max: 3, step: 0.01, value: 0.8 },
        { key: "mix", min: 0.002, max: 0.12, step: 0.001, value: 0.03 },
        { key: "amp", min: 0, max: 127, step: 1, value: 63 },
        { key: "phase", min: -12.56, max: 12.56, step: 0.01, value: 0 }
      ]
    },
    {
      id: "tpl_checker",
      name: "Checker Warp",
      expr: "((sin((x+t)*params.f1)+sin((y-t> x *params.f2)*params.f3)+sin((y^y&t)*params.f4))*params.f2+0.2)*255",
      paramDefs: [
        {
          "key": "f1",
          "min": 0.0001,
          "max": 0.001,
          "step": 0.00001,
          "value": 0.001
        },
        {
          "key": "f2",
          "min": 0.001,
          "max": 3,
          "step": 0.001,
          "value": 0.02
        },
        {
          "key": "f3",
          "min": -5,
          "max": 9,
          "step": 0.01,
          "value": 5
        },
        {
          "key": "f4",
          "min": 0.0001,
          "max": 0.1,
          "step": 0.0001,
          "value": 0.02
        }
      ]
    },
    {
      id: "tpl_ripple",
      name: "Radial Ripple",
      expr: "(sin(hypot(x-w*0.5,y-h*0.5)*params.freq-tSmooth*params.speed+params.phase)*params.amp)+128",
      paramDefs: [
        { key: "freq", min: 0.01, max: 0.2, step: 0.001, value: 0.06 },
        { key: "speed", min: 0.1, max: 4, step: 0.01, value: 1.2 },
        { key: "amp", min: 0, max: 127, step: 1, value: 120 },
        { key: "phase", min: -12.56, max: 12.56, step: 0.01, value: 0 }
      ]
    },
    {
      id: "tpl_stripes",
      name: "Scan Stripe",
      expr: "(sin((y*params.scan+tSmooth*params.speed))+sin((x*params.freq-tSmooth*params.speed*0.5)+params.phase))*params.amp+128",
      paramDefs: [
        { key: "scan", min: 0.01, max: 0.3, step: 0.001, value: 0.08 },
        { key: "freq", min: 0.005, max: 0.2, step: 0.001, value: 0.03 },
        { key: "speed", min: 0.1, max: 4, step: 0.01, value: 1.1 },
        { key: "amp", min: 0, max: 127, step: 1, value: 64 },
        { key: "phase", min: -12.56, max: 12.56, step: 0.01, value: 0 }
      ]
    }
  ];

  global.VB_DATA = { builtinPresets, defaultParamDefs, builtinTemplates };
})(window);
