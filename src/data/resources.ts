/**
 * Resources（长尾内容页）数据源
 * 每篇文章一个对象；正文 sections 用 HTML 字符串（内链指向产品详情页）
 * zh 字段可选：有 zh 的文章生成中文版页面，没有则仅英文
 * 新增文章 = 复制一段对象改内容，页面自动生成
 */

export interface ResourceSection {
  h2: string;
  html: string;
}

export interface ResourceFaq {
  q: string;
  a: string;
}

export interface ResourceArticle {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: number;
  tag: string;
  sections: ResourceSection[];
  faq: ResourceFaq[];
  relatedProducts: { model: string; href: string; caption: string }[];
  relatedCategory: { name: string; href: string };
  zh?: {
    title: string;
    description: string;
    sections: ResourceSection[];
    faq: ResourceFaq[];
    caption: string;
  };
}

export const resources: ResourceArticle[] = [

  {
    slug: 'sld-vs-ase-light-source',
    title: 'SLD vs ASE Light Source for FOG: Coherence and Scale Factor Error',
    description:
      'An SLD at 1310 nm prints 35 nm of spectrum and no wavelength stability row. An ASE at 1530 or 1560 nm prints 6 or 10 nm, 50 or 200 ppm over temperature, and 10 mW. How coherence length, scale factor error and the power budget separate the two.',
    date: '2026-12-15',
    readingTime: 7,
    tag: 'Technology',
    sections: [
      {
        h2: 'Where the source enters the scale factor',
        html: `<p>SLD vs ASE, a superluminescent diode against an amplified spontaneous emission source, is the first fork in choosing a light source for a FOG, and one equation explains why. The Sagnac phase produced by a rate &Omega; is 2&pi;DL&Omega; divided by &lambda;c, with D the coil diameter, L the fiber length and &lambda; the source wavelength. Read &lambda; as the power-weighted centre of the spectrum, and a fractional shift of that centre is the same fractional shift in scale factor, with the opposite sign. One nanometre is 763 ppm at 1310 nm, 654 ppm at 1530 nm and 641 ppm at 1560 nm.</p>
<p>Against that, the <a href="/products/lkf-ase/" class="text-blue-700 underline">LKF-ASE</a> sheet prints wavelength stability of 5 ppm at 25 &deg;C over 30 minutes, and over &minus;40 to +70 &deg;C either 50 ppm on the 1530 nm column or 200 ppm on the 1560 nm column. The <a href="/products/lkf-sld/" class="text-blue-700 underline">LKF-SLD</a> sheet prints no wavelength stability row at all. It gives a spectral width of &ge;35 nm, a ripple of &le;0.2 dB and three output power bins. A width and a ripple do not place a centre, so nothing on that sheet says how far the centre drifts. For scale factor work, that is the first question to the supplier, not the last.</p>`,
      },
      {
        h2: 'Source coherence is the width read backwards',
        html: `<p>Source coherence length uses the same line of the sheet. Take the usual form, wavelength squared over spectral width: 1310 nm with &ge;35 nm gives 49 &micro;m for the SLD, 1530 nm with 6 nm gives 390 &micro;m and 1560 nm with 10 nm gives 243 &micro;m for the ASE. In glass at a group index of 1.47 those are 33, 265 and 166 &micro;m of fiber path. The ASE sheet states a Gaussian shape, which puts a factor of 0.44 in front of its two figures; the SLD sheet states no shape. Either way the ratios do not move, and the 1530 nm column stays eight times the SLD while the 1560 nm column stays five times.</p>
<table><thead><tr><th>Row</th><th>LKF-SLD</th><th>LKF-ASE 1530</th><th>LKF-ASE 1560</th></tr></thead><tbody><tr><td>Wavelength</td><td>1310 nm</td><td>1530 nm</td><td>1560 nm</td></tr><tr><td>Spectral width</td><td>&ge;35 nm</td><td>6 nm</td><td>10 nm</td></tr><tr><td>Coherence length</td><td>49 &micro;m</td><td>390 &micro;m</td><td>243 &micro;m</td></tr><tr><td>Coherent slice, Lc/(2n)</td><td>16.7 &micro;m</td><td>133 &micro;m</td><td>83 &micro;m</td></tr><tr><td>Ripple or modulation</td><td>&le;0.2 dB</td><td>0.1 dB</td><td>0.1 dB</td></tr><tr><td>Output power</td><td>200 to &ge;800 &micro;W</td><td>&ge;10 mW</td><td>&ge;10 mW</td></tr><tr><td>Power stability, full temp</td><td>&le;3%</td><td>5%</td><td>10%</td></tr><tr><td>Wavelength stability, full temp</td><td>not printed</td><td>50 ppm</td><td>200 ppm</td></tr><tr><td>Polarization extinction ratio</td><td>&le;1.2 or &ge;12 dB</td><td>not printed</td><td>not printed</td></tr></tbody></table>
<p>What the length decides is which returned waves can interfere with the forward one. A wave scattered or reflected at distance z adds 2nz of path, so it stays coherent only while 2nz is inside the coherence length: z up to 16.7 &micro;m for the SLD, 133 &micro;m for the ASE at 1530 nm and 83 &micro;m at 1560 nm. Connector end faces, splices and chip facets sit millimetres or centimetres apart, orders beyond all three, so coherence is not a switch that rules either source out. It sets the thickness of the near-end slice of coil whose Rayleigh backscatter can interfere coherently, and there the ASE slice is five to eight times longer. Neither sheet prints a backscatter figure, so treat that ratio as the size of the thing to test on your own coil.</p>`,
      },
      {
        h2: 'A 1,460 m coil in the thermal chamber',
        html: `<p>Picture the run that turns the wavelength row into a number. A 1550 nm development gyro built on a 1,460 m LKF-FC98 coil goes into a chamber stepped from &minus;40 to +65 &deg;C, the operating range the <a href="/products/lkf-fs98h/" class="text-blue-700 underline">LKF-FS98H</a> sheet prints. Scale factor is logged at both ends. The gyro's three 1550 nm columns promise full-temp scale factor repeatability of &le;50 ppm for the complete unit.</p>
<p>If the build carries the 1560 nm ASE, its wavelength stability row allows 200 ppm across a slightly wider &minus;40 to +70 &deg;C span. Called across the chamber's 105 K in proportion (the sheet gives only the endpoints), that is about 190 ppm from the source alone, nearly four times the complete gyro row. The 1530 nm column allows 50 ppm, about 48 ppm over 105 K, level with the whole row. Neither figure says the gyro will miss its spec, because the source term adds to coil and electronics terms rather than replacing them. It says the source is a first-order term in a 50 ppm budget, where a 10 ppm term would not be.</p>`,
      },
      {
        h2: 'Twelve times the power, and where it goes',
        html: `<p>Output power is where the ASE is in a different class. Its sheet prints &ge;10 mW, adjustable, on both wavelength columns. The SLD's three bins stop at &ge;800 &micro;W, so the ASE is 12.5 times the top SLD bin (11 dB) and 50 times the 200 &micro;W entry bin (17 dB).</p>
<p>At the detector none of that arrives raw. A PIN-FET in its high-gain setting saturates at 4 &micro;W, so 10 mW needs 34 dB of padding to land at that rail, against 23 dB for 800 &micro;W. What the extra power buys, once padded, is signal to noise. In a shot-noise-limited receiver the phase noise per root hertz falls as one over the square root of photocurrent, which is one over the square root of power: 12.5 times the power is 3.5 times lower angle random walk. That gain arrives only if nothing else is already louder than shot noise, since relative intensity noise and backscatter both grow with power as well.</p>
<p>Power stability points the same way as wavelength once the loop is open. Over &minus;40 to +70 &deg;C the SLD holds &le;3%, while the ASE allows 5% at 1530 nm and 10% at 1560 nm, with 1% for both over 30 minutes at 25 &deg;C. In a closed-loop gyro these are signal levels. In an open-loop design, where the demodulated photocurrent is the rate output, intensity is scale factor one to one: 3% is 30,000 ppm, 5% is 50,000 ppm and 10% is 100,000 ppm, against 50 to 200 ppm of wavelength. That ratio, not the spectrum, decides whether a given source can sit in an open loop.</p>`,
      },
      {
        h2: '1530 or 1560 nm, and where the SLD still fits',
        html: `<p>The two ASE columns are not a bigger and a smaller version of one part. Going from 1530 to 1560 nm widens the spectrum from 6 to 10 nm and shortens coherence from 390 to 243 &micro;m, which is the reason to choose it if backscatter is the worry. The same step loosens wavelength stability over temperature from 50 to 200 ppm and doubles the full-temp power window from 5% to 10%, while the 5 ppm short-term row stays the same on both. Across the quoted 110 K span, the 1530 nm column moves at 0.45 ppm per K and the 1560 nm column at 1.8 ppm per K.</p>
<p>The coil table settles the first cut. The FC98 and FC120 coils are wound for 1550 nm, and both ASE columns sit off that number, 20 nm low and 10 nm high. A fixed offset is absorbed at calibration, 1.3% and 0.6% of scale factor; only the drift after calibration costs you. For a 1310 nm coil such as the FC60, the SLD is the source on the shelf, and the FS98H sheet itself prints 200 ppm full-temp scale factor repeatability on its 1310 nm column against 50 ppm on its 1550 nm columns. The SLD sheet prints no wavelength row to compare against it, so ask for the drift figure before the design leans on it. The rest of the <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber-optic parts</a> in the front end are picked the same way, from the coil outward.</p>`,
      },
      {
        h2: 'What to ask before picking a column',
        html: `<ul><li>The definition behind the wavelength row, peak or power-weighted centre, and the tolerance around it, because the scale factor takes the centre</li><li>Whether the SLD ripple row and the ASE spectral modulation row are measured the same way</li><li>Wavelength drift over temperature for the SLD, a row its sheet does not print</li><li>Polarization extinction ratio for the ASE, plus package dimensions, pigtail type and TEC current, none of which its sheet prints</li><li>Backscatter or relative intensity noise data if coherence noise is the reason you are comparing widths</li><li>Receiver saturation power, since 10 mW needs 34 dB of pad to meet a 4 &micro;W rail</li></ul>
<p>Send the coil wavelength and the full-temperature scale factor error budget, and the source column can be picked from the rows above rather than from a prototype.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can the 1310 nm SLD drive a 1550 nm coil?',
        a: 'No. The FC98 and FC120 coils are wound for 1550 nm and the SLD sheet covers 1310 nm only, so the window does not match. For 1550 nm work the choice is the ASE at 1530 or 1560 nm. A fixed offset of 10 or 20 nm from 1550 nm is calibrated out; only the drift after calibration costs scale factor.',
      },
      {
        q: 'The ASE gives 10 mW and my receiver saturates at 4 µW. Is 34 dB of loss really needed?',
        a: 'Yes, for that receiver and gain setting. 10 mW over 4 µW is 2,500, which is 34 dB. Padding the light down does not steady the source: the 5% or 10% full-temperature power stability still applies at the lower level. For an 800 µW SLD bin the pad is 23 dB.',
      },
      {
        q: 'Does a wider spectrum always mean a safer gyro?',
        a: 'Only where backscatter coherence is the limiting noise. On these sheets the wider spectrum belongs to the 1560 nm ASE at 10 nm, which also carries 200 ppm wavelength stability over temperature against 50 ppm for the 6 nm column at 1530 nm. Coherence falls as width rises, while scale factor error follows the centre wavelength. Between the two ASE columns those two numbers move in opposite directions.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-SLD', href: '/products/lkf-sld/', caption: '1310 nm superluminescent diode, ≥35 nm spectrum, 200 to ≥800 µW' },
      { model: 'LKF-ASE', href: '/products/lkf-ase/', caption: '1530 or 1560 nm ASE light source, 6 or 10 nm spectrum, ≥10 mW' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'pin-fet-responsivity-selection',
    title: 'PIN-FET Selection: Responsivity, Bandwidth and Noise Floor',
    description:
      'The three responsivity columns on a PIN-FET sheet all divide back to 0.9 A/W, so what you select is a slice of one 2.88 V output window, not a better detector. Why a bright source pins the output at the rail, and why the 0.5 mV noise row describes the dark and not the light.',
    date: '2026-12-08',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'Three columns, one photodiode',
        html: `<p>A PIN-FET responsivity column is not a property of its photodiode. The <a href="/products/lkf-pin-fet/" class="text-blue-700 underline">LKF-PIN-FET</a> sheet prints 0.72, 0.36 and 0.18 V per &micro;W. Divide each by its own transimpedance row, assuming that resistor is the only gain between the diode and the pin, and the photocurrent comes out identical: 0.72 over 800 k&Omega; is 0.9 &micro;A per &micro;W, 0.36 over 400 k&Omega; is 0.9, 0.18 over 200 k&Omega; is 0.9. One detector, three feedback resistors. At 1310 nm, 0.9 A/W is 85 per cent of the 1.06 A/W a photodiode reaches at full quantum efficiency, which is what a working part measures.</p>
<p>So the column is a gain setting, and what it changes is the window, not the sensitivity. Saturation is 4, 8 and 16 &micro;W across the three columns. Multiply by the responsivity of each and every column stops at 2.88 V. The floor moves the same way: 0.03 &micro;W at high gain is 21.6 mV, 0.1 &micro;W at low gain is 18 mV. Both ends of the linear range are written in output volts.</p>
<table><thead><tr><th>Row</th><th>0.72 V/&micro;W</th><th>0.36 V/&micro;W</th><th>0.18 V/&micro;W</th></tr></thead><tbody><tr><td>Transimpedance</td><td>800 k&Omega;</td><td>400 k&Omega;</td><td>200 k&Omega;</td></tr><tr><td>Photocurrent per &micro;W</td><td>0.9 A/W</td><td>0.9 A/W</td><td>0.9 A/W</td></tr><tr><td>Saturation light</td><td>&ge;4 &micro;W</td><td>&ge;8 &micro;W</td><td>&ge;16 &micro;W</td></tr><tr><td>Output there</td><td>2.88 V</td><td>2.88 V</td><td>2.88 V</td></tr><tr><td>Minimum linear light</td><td>&le;0.03 &micro;W</td><td>&le;0.05 &micro;W</td><td>&le;0.1 &micro;W</td></tr><tr><td>Output there</td><td>21.6 mV</td><td>18 mV</td><td>18 mV</td></tr><tr><td>Linear window</td><td>42.5 dB</td><td>44.1 dB</td><td>44.1 dB</td></tr></tbody></table>
<p>That is 42.5 dB of usable range on the high-gain column and 44.1 dB on the other two, for four times the optical headroom. The 1.6 dB difference is real and small, and it decides less than most buyers think.</p>`,
      },
      {
        h2: 'Where 20 dB goes missing on the bench',
        html: `<p>Incoming inspection, five units, an <a href="/products/lkf-sld/" class="text-blue-700 underline">LKF-SLD</a> driven at 100 mA, and the obvious test: mate the two 1 m pigtails and read the output. The source column you bought delivers 200 to 400 &micro;W into the fiber. The receiver saturates at 4 &micro;W. Mated directly, the output sits at 2.88 V and does not move while drive current sweeps from 100 to 150 mA. Nothing is broken. The light is 17 to 20 dB over the ceiling.</p>
<p>The pad is the ratio. 200 over 4 is 50, or 17 dB. 400 over 4 is 100, or 20 dB. The &ge;800 &micro;W column against the 4 &micro;W row is 200, or 23 dB. Put 20 dB in and a 400 &micro;W source lands at 4 &micro;W, right on the rail. Put 23 in and it lands at 2 &micro;W, still 66 times above the 0.03 &micro;W floor.</p>
<p>Two habits follow. Fix the pad before you argue about part numbers, and write the expected voltage on the test sheet instead of the expected responsivity. A line that says 0.72 V/&micro;W fails every time a source runs bright; a line that names the pad and a band, 1.4 to 2.9 V at 20 dB, fails only when something is actually wrong. The &plusmn;3 per cent linearity row is a claim about that same 2.88 V span, which is 86 mV of deviation, not about the light.</p>`,
      },
      {
        h2: 'The noise row does not move',
        html: `<p>Noise RMS voltage is &le;0.5 mV on all three columns. Check it against the resistor that sets it: Johnson noise across a band is the square root of 4kTR times the bandwidth. On 800 k&Omega; over 10 MHz that is 0.36 mV, over 4 MHz 0.23 mV. On 200 k&Omega; over 10 MHz it is 0.18 mV. The 0.5 mV row fits the high-gain column with 1.4 times of margin and sits 2.8 times above the floor of the low-gain column. One number across three settings is either a figure taken on one of them and copied, or a guarantee loose enough to cover all three.</p>
<p>The row also carries no bandwidth, and bandwidth is what turns a voltage into a density. Read 0.5 mV over 10 MHz and it is 158 nV/&radic;Hz, against 115 nV/&radic;Hz from the 800 k&Omega; resistor alone. Read it over 4 MHz and the density doubles to 250. Same row, two different parts.</p>
<p>It is a dark figure as well. At the top of the high-gain window, 4 &micro;W through 0.9 A/W is 3.6 &micro;A, and shot noise on that current over 10 MHz reaches 2.7 mV, five times the row. At the 0.03 &micro;W floor the current is 27 nA and shot noise falls to 0.24 mV, under the thermal 0.36. The receiver is thermal-limited at the bottom of its window and shot-limited at the top, and the printed row describes only the bottom.</p>`,
      },
      {
        h2: '4 to 10 MHz against a 204 kHz signal',
        html: `<p>3 dB bandwidth prints as 4 to 10 MHz for the module, not per column. That distinction matters because a transimpedance stage usually gives up band as the feedback resistor rises. If the band scaled simply as one over resistance, the 200 k&Omega; column would reach 16 MHz; the sheet stops at 10. Treat 10 as a cap on the module and 4 as the figure a supplier can be held to.</p>
<p>What the receiver must pass is the phase modulation of the coil, c over twice the group index times length. At 1.47 that runs at 204 kHz on a 500 m coil, 70 kHz at 1,460 m, 46 kHz at 2,220 m. Four megahertz clears the fastest by 19 times, so bandwidth is not where a FOG front end runs out of room.</p>
<p>Noise is. Filter behind the detector and the 0.5 mV shrinks with the square root of the band you keep. At 200 kHz it becomes 0.5 times the square root of 0.02, which is 0.07 mV. A receiver 50 times wider than the loop needs carries 7 times the noise, and that ratio is bought with nothing.</p>`,
      },
      {
        h2: 'Pairing the light source to the window',
        html: `<p>Three source columns, three receiver columns, one rule: source power divided by the receiver saturation row is the loss the optical path has to supply. 200 to 400 &micro;W against 4 &micro;W needs 17 to 20 dB. The &ge;800 &micro;W column needs 23 dB against 4 &micro;W, or 17 dB against 16 &micro;W. If the path cannot lose that much, buy a smaller source rather than a lower-gain receiver, because gain is what you spend to resolve dim light.</p>
<p>Two source rows decide whether the pairing survives temperature. Full-temp power variation is &le;3 per cent and ripple is &le;0.2 dB over a spectrum of &ge;35 nm. At 2 &micro;W of incident light, 3 per cent is 0.06 &micro;W, which is 0.043 V at high gain. Small against the 2.88 V rail, and larger than the 21.6 mV floor if you sit at the bottom of the window.</p>
<p>The cooler row splits in two: &le;700 mA steady over the full range, &ge;1200 mA for a fast start. Budget 700. The other number is a transient you see for a few seconds after power-up and never again.</p>`,
      },
      {
        h2: 'Six lines for the inquiry',
        html: `<ul><li>Which of the three columns, and at which wavelength the V per &micro;W was measured, since one number covers 1290 to 1560 nm</li><li>The bandwidth behind the 0.5 mV noise row, and the gain it was taken at</li><li>Whether 4 to 10 MHz applies per column or to the module</li><li>The brightest light the path can ever deliver, including a connector mated without a pad</li><li>Reverse bias the detector is rated for, a row the sheet does not print</li><li>Pigtail: SM or PM, 125 or 80 &micro;m cladding, and length</li></ul>
<p>Then compare against the integrated option. The <a href="/products/lkf-spc1310/" class="text-blue-700 underline">SPC1310</a> prints the detector side of this same chain inside one package: 0.37 to 0.43 A/W, 180 to 220 k&Omega;, &ge;7 MHz, &le;0.8 mV. Weigh that against losing the choice of gain before you decide integration is cheaper. The remaining <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber-optic parts</a> sit on the same shelf.</p>`,
      },
    ],
    faq: [
      {
        q: 'If I pick the 0.18 V/µW version, do I get four times the optical range?',
        a: 'Optically yes, in decibels barely. Saturation moves from 4 to 16 µW, but the floor moves from 0.03 to 0.1 µW at the same time, so the window goes from 42.5 to 44.1 dB. What the low-gain column really buys is headroom against a hot return; what it costs is 3.3 times the weakest light you can resolve, 0.1 µW against 0.03 µW.',
      },
      {
        q: 'Does a 0.5 mV noise row mean the module is shot-noise limited?',
        a: 'No, it is a dark figure. At the top of the high-gain window, 4 µW through 0.9 A/W is 3.6 µA of photocurrent, and shot noise over 10 MHz is 2.7 mV, five times the printed row. Shot noise falls to 0.24 mV at 0.03 µW, under the 0.36 mV of Johnson noise from the 800 kΩ resistor. The receiver is thermal-limited at the weak end and shot-limited at the strong end.',
      },
      {
        q: 'The sheet says 4 to 10 MHz. Can I run a faster loop with it?',
        a: 'Hold the supplier to 4 MHz. The row is not split by gain, and a transimpedance stage loses band as the feedback resistor rises, so the number probably belongs to one column. A 500 m coil needs 204 kHz, which 4 MHz clears by 19 times, so the limit rarely binds on a gyro. Filtering the receiver down to 200 kHz also cuts the 0.5 mV noise to 0.07 mV.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-PIN-FET', href: '/products/lkf-pin-fet/', caption: 'Optical receiver module, three transimpedance settings, 1290 to 1560 nm' },
      { model: 'LKF-SLD', href: '/products/lkf-sld/', caption: '1310 nm superluminescent diode, ≥35 nm spectrum, 200 to ≥800 µW' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'silicon-photonic-transceiver-for-fog',
    title: 'Silicon-Photonic Transceivers: When One Chip Replaces Three Parts',
    description:
      'A silicon photonic transceiver folds a three-axis FOG front end into one package of 15 g with one source and one cooler. Where the light goes once 350 µW is split three ways, why the output is current and three amplifiers move to your board, and the two rows the sheet leaves blank.',
    date: '2026-12-01',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'Two power rows, and only one of them doubles',
        html: `<p>A <strong>silicon photonic transceiver</strong> puts one light source, the splitters that fan it out and three photodetectors into a single package. On a three-axis gyro the first budget it changes is power, not volume.</p>
<p>Take the <a href="/products/lkf-f3g20/" class="text-blue-700 underline">LKF-F3G20</a>: 52 &times; 51 &times; 52 mm, under 300 g, &plusmn;500 &deg;/s, 200 Hz, 1 &deg;/h, and two power rows, &le;4 W steady and &le;8 W across &minus;45 to +70 &deg;C. Nothing in the signal chain works harder at either end of that 115 K swing except the coolers, which hold each source at its own setpoint while the housing moves.</p>
<p>Three discrete sources mean three coolers, three 10 k&Omega; thermistors and three loops starting together against a 2 A inrush row. The <a href="/products/lkf-tios1310/" class="text-blue-700 underline">LKF-TIOS1310</a> prints one of each: one source, one thermistor value, one TEC row of &le;0.7 A over &minus;45 to +70 &deg;C, in &le;15 g.</p>`,
      },
      {
        h2: 'One power row, two readings',
        html: `<p>Inside, a polarized SLD feeds a PM 1&times;3 coupler, then PM 1&times;2 couplers, then three detectors, and three analog currents come out. The split starts the arithmetic, and the sheet gives it one number: fiber output power &ge;350 &micro;W.</p>
<p>Read that as the assembly total and an ideal three-way division leaves 117 &micro;W per axis, before excess loss. Read it as per port and each axis gets the full 350 &micro;W, with only the coupler's excess to pay. The two readings differ by 4.8 dB, and the sheet prints no port count to settle it. Ask.</p>
<p>Detected power sets the noise floor on a 500 m coil, and shot-limited angle random walk falls as the inverse square root of power. Three times less light is 1.7 times the ARW; against a single-axis module at 400 to 600 &micro;W, the pessimistic reading is 4.3 times less light and 2.1 times the ARW.</p>`,
      },
      {
        h2: 'The amplifier leaves the package',
        html: `<p>The output row moves work onto your bench: three channels of analog current. No transimpedance is inside, so three amplifiers, three feedback resistors and three noise budgets land on your board.</p>
<p>Start from 11.7 &micro;A: 117 &micro;W through the &ge;0.1 A/W responsivity printed at low bias. A 200 k&Omega; transimpedance turns that into 2.34 V. Shot noise at that current is 387 nV/&radic;Hz across the resistor against 58 nV/&radic;Hz of Johnson noise, so the receiver stays shot-limited and the gain is not where the penalty sits.</p>
<p>The bias is. At 1310 nm a photodiode at 100 per cent quantum efficiency gives 1.06 A/W; 0.1 A/W is 9.5 per cent, and the 0.37 to 0.43 A/W on the <a href="/products/lkf-spc1310/" class="text-blue-700 underline">SPC1310</a> detector is 35 to 41 per cent. The only bias the three-axis sheet prints is &minus;1 V, in the dark-current row at &le;10 nA. Ask what reverse voltage is allowed before you design around 0.1 A/W.</p>`,
      },
      {
        h2: 'Two rows that are missing',
        html: `<p>The first is detector bandwidth. The SPC1310 prints &ge;7 MHz at 25 &deg;C; the three-axis assembly prints none. What the detector must pass is the phase-modulation frequency, c over twice the group index times the coil length. At 1.47 that is 204 kHz on 500 m, 70 kHz at 1,460 m, 46 kHz at 2,220 m.</p>
<p>A 7 MHz part clears the shortest coil by 34 times, so the missing row is unlikely to bite. Unlikely is not a figure you can put in a qualification report.</p>
<p>The second is crosstalk between axes. The SPC1310 prints source-to-detector crosstalk at &le;0.06 V. Three detectors behind one source leak between channels, set by the directivity of the 1&times;3 splitter. No row covers it, and all three gyro outputs now share a package.</p>`,
      },
      {
        h2: 'The rows, side by side',
        html: `<p>One axis at a time: the single-axis three-in-one against the three-axis assembly.</p>
<table><thead><tr><th>Row</th><th>LKF-SPC1310, one axis</th><th>LKF-TIOS1310, three axes</th></tr></thead><tbody><tr><td>Light per axis</td><td>400 to 600 &micro;W</td><td>&ge;350 &micro;W, no port count</td></tr><tr><td>Source extinction</td><td>&le;1 dB</td><td>&ge;12 dB</td></tr><tr><td>Spectral width</td><td>&ge;30 nm</td><td>&ge;27 nm</td></tr><tr><td>TEC current</td><td>&le;800 mA</td><td>&le;0.7 A, no fast-start row</td></tr><tr><td>Output</td><td>voltage, 180 to 220 k&Omega;</td><td>current, &ge;0.1 A/W</td></tr><tr><td>Detector bandwidth</td><td>&ge;7 MHz</td><td>no row</td></tr><tr><td>Channel crosstalk</td><td>&le;0.06 V</td><td>no row</td></tr></tbody></table>
<p>The spectrum also narrows against the standalone SLD, from &ge;35 nm to &ge;27 nm, which stretches coherence length at 1310 nm from 49 &micro;m to 64 &micro;m and returns more Rayleigh backscatter to the detectors. Ripple goes from &le;0.2 dB to &le;0.3 dB, and full-temperature power stability from &le;3 to &le;5 per cent, though the SLD row prints no range, so those two are not quite comparable.</p>
<p>One row moves the right way and pays for the exercise: &ge;12 dB polarization extinction at the source, where the single-axis three-in-one prints &le;1 dB, an unpolarized output. A PM split of unpolarized light discards about half at the first polarizing element, so a three-axis bench built on that part loses 3 dB before the coupler is counted.</p>`,
      },
      {
        h2: 'Where it fits, where it does not',
        html: `<p>Put the numbers against a gyro class. The F3G20 prints 1 &deg;/h bias stability and 0.1 &deg;/&radic;h random walk. A 0.021 &deg;/&radic;h front end sits 4.8 times inside that, so the three-way split costs nothing at this grade.</p>
<p>Move to a 0.05 &deg;/h part with a 0.005 &deg;/&radic;h row and the pessimistic reading is fatal, because the penalty is optical power and the recovery is coil geometry. A 1,460 m coil on an 84 mm mean diameter carries 5.2 times the radius-length product of a 500 m coil on 47 mm, against the 2.1 times the split took. That leaves 2.5 times net, for a gyro going from 150 g to 540 g.</p>
<p>The sheet also prints no shock or vibration row, and neither does the F3G20. On a bench platform that is fine. On anything launched, it is a question for the drawing.</p>`,
      },
      {
        h2: 'Four lines for the inquiry',
        html: `<ul><li>Light per axis, and whether the &ge;350 &micro;W row is the assembly total or per port</li><li>The random walk the whole gyro has to hit, not the coil's</li><li>The reverse bias your transimpedance design allows, or a maximum from the drawing</li><li>Coil length per axis, which sets the modulation frequency the detectors must pass</li></ul>
<p>Send those four and the answer is a part number plus the two rows the sheet still owes you. The rest of the <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber-optic parts</a> sit on the same shelf.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can one source feed three axes without giving up bias?',
        a: 'Bias and random walk are separate costs. The split takes optical power, and that shows up in ARW, not in bias. What does touch bias is polarization: the source prints ≥12 dB extinction, but the cross-polarized wave your detector sees is made by the coil, so 12 dB at the source is not 12 dB at the coil. The other bias risk is inter-axis leak, and that row is not on the sheet.',
      },
      {
        q: '0.1 A/W is a quarter of what a PIN-FET gives. Is the detector worse?',
        a: 'It is the bias, not the material. A 1310 nm photodiode at 100 per cent quantum efficiency reaches 1.06 A/W; 0.1 A/W is 9.5 per cent and 0.40 A/W is 38 per cent. The only bias the sheet prints is −1 V, in the dark-current row. Ask for the maximum reverse voltage before you design the transimpedance around 0.1 A/W.',
      },
      {
        q: 'My gyro is 0.05 °/h. Is the three-axis part ruled out?',
        a: 'Not by the part, by the coil. 117 µW per axis costs 2.1 times the ARW against a 500 µW single-axis module, and a 1,460 m coil on an 84 mm mean diameter returns 5.2 times the radius-length product, so the net is 2.5 times in your favour. At that length check the modulation frequency, 70 kHz, and add the mass: 540 g against 150 g.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-TIOS1310', href: '/products/lkf-tios1310/', caption: 'Silicon-photonic three-axis transceiver, three analog current outputs' },
      { model: 'LKF-F3G20', href: '/products/lkf-f3g20/', caption: 'Three-axis FOG, 1 °/h, 52 × 51 × 52 mm' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'three-in-one-optical-device-spc1310',
    title: 'What a Three-in-One Optical Device Replaces in a FOG Front End',
    description:
      'The SPC1310 folds an SLED, a coupler and a PIN-FET receiver into one package, and the front end that has to fit beside a 55 mm coil shrinks with it. What that costs: one failure now takes three functions with it, and receiver gain, saturation limit and source polarization stop being your choice.',
    date: '2026-11-24',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'A dish on the roof of a moving truck',
        html: `<p>A three in one optical device collapses the source, the coupler and the receiver of a FOG front end into one package. The SPC1310 is ours, and the tradeoff is plain: what the footprint gains, serviceability pays for.</p>
<p>Picture the gain. A satcom-on-the-move terminal on the roof of a truck crossing a mountain pass at 80 km/h, the gimbal holding a dish on target over broken road. The gyro feeding it lives through 4.2 g between 20 and 2000 Hz and a cabin swinging from &minus;40 to +70 &deg;C. The LKF-FS60 is 60 &times; 60 &times; 30 mm and 150 &plusmn; 20 g, and at &le;0.20 &deg;/h bias stability it walks about 0.8&deg; of heading over a four-hour drive uncorrected.</p>
<p>Inside that 60 mm cube the light path has to fit beside the coil. The LKF-FC60 is 39 mm bore and 55 mm outside diameter, leaving a 5 mm band around it and 21.5 mm of depth above. Discretely, the front end is three packages: the <a href="/products/lkf-sld/" class="text-blue-700 underline">SLD</a> at 22 &times; 12.6 &times; 7.3 to 8.0 mm or 16.8 &times; 9 &times; 5.7 mm with &ge;1 m of pigtail; a coupler; and a receiver module.</p>`,
      },
      {
        h2: 'What is actually inside the package',
        html: `<p>The <a href="/products/lkf-spc1310/" class="text-blue-700 underline">SPC1310</a> is a hybrid integration: an SLED, a coupler and a PIN-FET receiver in one housing, source and detector sharing the same body and thermal path.</p>
<ul><li>Source: 400 to 600 &micro;W at 100 mA and 25 &deg;C, 1310 &plusmn; 20 nm center, 3 dB bandwidth &ge;30 nm, ripple &le;0.2 dB, full-temperature power stability &le;5 per cent over &minus;55 to +75 &deg;C, TEC current &le;800 mA, operating current 100 to 150 mA.</li>
<li>Detector: current responsivity 0.37 to 0.43 A/W, transimpedance 180 to 220 k&Omega;, voltage responsivity 0.067 to 0.086 V/&micro;W, dark voltage &minus;1.1 to &minus;0.7 V at 100 mA, bandwidth &ge;7 MHz at 25 &deg;C, noise &le;0.8 mV, full-temperature responsivity stability &le;5 per cent over &minus;55 to +75 &deg;C.</li>
<li>Across the assembly rather than across one part: sensitivity &le;&minus;43 dBm, source-to-detector crosstalk &le;0.06 V.</li></ul>
<p>Those last two rows are what a discrete bench cannot buy. Sensitivity and internal crosstalk belong to the assembled package, not the parts inside it, so on a discrete front end you measure them yourself, unit by unit, at incoming inspection.</p>`,
      },
      {
        h2: 'What the merge does to the source',
        html: `<p>The integrated source prints one extinction-ratio row: &le;1 dB. The standalone SLD prints two options, &le;1.2 dB or &ge;12 dB, so a polarized source exists in the catalog, but only as the discrete part. The polarization then has to be made downstream, by the block that also splits and modulates: the MIOC1310 Y-waveguide. The light path becomes a source-and-receiver package plus a waveguide, and each now hands a crosstalk term to the other.</p>
<p>Then the spectrum: a 3 dB width of &ge;30 nm on the integrated module against &ge;35 nm on the standalone SLD, 5 nm narrower around the same 1310 &plusmn; 20 nm center. Coherence length goes as roughly the square of the wavelength over the spectral width, so the narrower source buys a longer one, and a longer coherence length returns more Rayleigh backscatter into the detector. That arrives as bias.</p>
<p>The thermal budget collapses too. The standalone SLD prints a working TEC current of &le;700 mA across the full-temperature steady range and a maximum of &ge;1200 mA for fast start-up, because the source has to be pulled down quickly from cold. The SPC1310 prints a single &le;800 mA, so a supply sized against the fast-start case has to be rechecked. The drift rows get more specific and a little looser: &le;3 per cent over &minus;45 to +70 &deg;C on the SLD, &le;5 per cent over &minus;55 to +75 &deg;C on the integrated module. And the receiver's drift, inherited on a discrete bench from whichever detector was mounted, is now published at &le;5 per cent responsivity stability.</p>`,
      },
      {
        h2: 'What one failure takes with it',
        html: `<p>The service bench is where the integration gets expensive, so read the tradeoff straight.</p>
<table><thead><tr><th>Point</th><th>Discrete front end</th><th>SPC1310</th></tr></thead><tbody><tr><td>Parts to align</td><td>SLD, coupler, PIN-FET</td><td>One module</td></tr><tr><td>Receiver gain</td><td>Three grades</td><td>One fixed part</td></tr><tr><td>Saturation power</td><td>Published</td><td>No row</td></tr><tr><td>Receiver linearity</td><td>&plusmn;3 per cent</td><td>No row</td></tr><tr><td>Source extinction</td><td>&le;1.2 dB or &ge;12 dB</td><td>&le;1 dB</td></tr><tr><td>Package outline</td><td>H-type, J-type</td><td>No row</td></tr><tr><td>Pigtail length</td><td>&ge;1 m</td><td>No row</td></tr><tr><td>Operating temperature</td><td>&minus;45 to +70 &deg;C</td><td>No row</td></tr><tr><td>One failure takes</td><td>One part</td><td>Source, coupler and detector</td></tr></tbody></table>
<p>Read the last row first. On a discrete bench the failure modes are separable: an SLED that has aged out is replaced without touching the receiver, a detector pushed into saturation is replaced without touching the source. Integrated, a field swap takes three functions with it.</p>
<p>Behind it sits a quieter effect. The discrete <a href="/products/lkf-pin-fet/" class="text-blue-700 underline">PIN-FET</a> is graded three ways, so the version can be matched to the optical power arriving at the fiber, and its saturation limit says where that version stops being linear. The integrated detector has no grade to pick, so the receiver is designed against a band, not a point. The merge that removes three splices also removes the trim.</p>
<p>The table also lists what the sheet does not print, so ask for it in writing before the layout is frozen. The receiver rows matter most: the PIN-FET publishes saturation points at &ge;4, &ge;8 and &ge;16 &micro;W against minimum linear power of &le;0.03, &le;0.05 and &le;0.1 &micro;W. Without those rows the working point comes from measuring the first units.</p>`,
      },
      {
        h2: 'What to send with the inquiry',
        html: `<p>Four lines make the answer short: coil length and outside diameter, the housing envelope, the optical power you expect at the receiver, and whether the source has to be polarized. On that last one, &le;1 dB extinction means unpolarized output, so a design needing a polarized source keeps the discrete SLD and adds a receiver.</p>
<p>Send those, and we will say whether the <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber-optic parts</a> on your list are the discrete three or the integrated module, and what the drawing must confirm first.</p>`,
      },
    ],
    faq: [
      {
        q: 'The SLD is offered with 12 dB polarization extinction and the SPC1310 only lists 1 dB. Can I get a polarized three-in-one?',
        a: 'Not from the published SPC1310 sheet. The polarized grade belongs to the standalone LKF-SLD, so a front end that needs a polarized source either keeps the SLD and adds a separate PIN-FET, or we confirm a custom variant. Raise it before the design is frozen rather than after.',
      },
      {
        q: 'If I move to the integrated module, can I still change the detector gain to match my optical power?',
        a: 'No. The discrete LKF-PIN-FET is graded three ways: 0.72, 0.36 and 0.18 V/µW, on 800, 400 and 200 kΩ transimpedance, each with its own saturation limit. The integrated detector is one fixed part, so the gain has to move into your downstream electronics instead.',
      },
      {
        q: 'The SPC1310 sheet has no operating temperature row. What temperature can I actually run it at?',
        a: 'The sheet gives full-temperature power stability of ≤5 per cent and responsivity stability of ≤5 per cent over −55 to +75 °C, but that is a drift figure, not a rated operating range. The discrete SLD is specified −45 to +70 °C with storage at −55 to +85 °C. Ask for the rated operating range in writing before the enclosure is fixed.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-SPC1310', href: '/products/lkf-spc1310/', caption: 'Three-in-one optical device: SLED, coupler and PIN-FET in one package' },
      { model: 'LKF-SLD', href: '/products/lkf-sld/', caption: '1310 nm superluminescent diode, H-type and J-type packages' },
      { model: 'LKF-PIN-FET', href: '/products/lkf-pin-fet/', caption: 'Optical receiver module in three responsivity grades' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'mioc-vs-discrete-optics-fog',
    title: 'MIOC vs Discrete Optics: Parts Count, Alignment and Drift in a FOG Bench',
    description:
      'A polarizer, a splitter and a phase modulator collapse into one chip with three pigtails. What that saves inside a 60 mm housing, why the insertion loss has to be counted twice, and why the -25 dB crosstalk row at +70 °C is the number that sets the design floor.',
    date: '2026-11-17',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'Five millimetres off each side, 130 g off the scale',
        html: `<p>A single-axis gyro leaves a 70 &times; 70 &times; 30 mm housing at 280 g and moves into a 60 &times; 60 &times; 30 mm one at 150 g. The coil does not change: 39 mm bore, 55 mm outside, 8.5 mm high, 500 m of PM 1310_80/135, 0.4 dB insertion loss. So the part that has to give is the optical bench behind it.</p>
<p>Built from discrete parts, that bench holds a polarizer, a 3 dB splitter and a phase modulator, each in its own package with two pigtails. A <strong>MIOC</strong> puts all three on one chip with three pigtails. The choice is a budget with four lines: parts and splices, crosstalk over temperature, insertion loss crossed twice, and the modulation the chip applies to its own light.</p>
<p>If those four lines fit in 60 mm, the shrink is a packaging job. If one does not, no housing change fixes it.</p>`,
      },
      {
        h2: 'Three packages, six pigtails, one chip',
        html: `<p>The discrete trio is three parts and six fiber ends. Three of those ends meet inside the bench — polarizer to splitter, splitter to modulator — and each joint has to hold the polarization axis over the full range. The <a href="/products/lkf-mioc1310/" class="text-blue-700 underline">MIOC</a> — an integrated-optics Y-waveguide — arrives with three pigtails of 1.2 m PM 125/80 &micro;m fiber and nothing to join: one to the source coupler, two to the coil.</p>
<table><thead><tr><th>Function</th><th>Discrete trio</th><th>LKF-MIOC1310</th></tr></thead><tbody><tr><td>Polarizer</td><td>Separate part, 2 pigtails</td><td>In the waveguide, &le;&minus;30 dB at 25 &deg;C</td></tr><tr><td>Split and combine</td><td>Fused coupler</td><td>50 &plusmn; 2 %, 50 &plusmn; 3 % general</td></tr><tr><td>Phase modulation</td><td>Modulator plus driver</td><td>V&pi; 3.5 V, &ge;300 MHz</td></tr><tr><td>Parts / pigtails</td><td>3 / 6</td><td>1 / 3</td></tr><tr><td>Joints inside the bench</td><td>3</td><td>0</td></tr></tbody></table>
<p>Three fewer splices is a small number in a table and a different one at the bench. An 80 &micro;m core joined to an 80 &micro;m core has to keep its axis within a couple of degrees, then live from &minus;45 to +70 &deg;C for the life of the unit. Where a joint cannot be made, the design does not ship; where it can be made but creeps, the creep arrives as bias, months later.</p>`,
      },
      {
        h2: 'The crosstalk row is a floor, not a target',
        html: `<p>Crosstalk is where a FOG loses bias, and this chip prints it twice: &minus;30 dB at room temperature and &minus;25 dB over temperature on the good grade, &minus;28 and &minus;23 dB on the general grade. Those are 3.2, 5.6, 4.0 and 7.1 per cent amplitude — the general grade carries 26 per cent more polarization error, and the good grade about three quarters more at +70 &deg;C than at 25 &deg;C.</p>
<p>So the room column is not the one to budget against. The chip is 5 dB worse at the hot end, where a gyro spends its worst hour, and the figure already contains the chip's own pigtail joints: anything spliced upstream adds and nothing subtracts. The floor is set at the factory.</p>
<p>Return loss is &minus;55 dB at both wavelengths, a value you can write into a budget. A three-part bench cannot offer that, because its reflections depend on how each joint was made and no sheet covers them.</p>`,
      },
      {
        h2: 'Count the chip twice',
        html: `<p>Light crosses the chip twice, source to coil and coil to detector, so 3.5 dB of insertion loss is a 7 dB line in the budget; the general grade's 4.0 dB becomes 8 dB — a fifth of the light reaching the coil, and a fifth of that coming back.</p>
<p>The temperature row repeats. 0.35 dB per pass is 0.7 dB round trip, a 15 per cent swing from &minus;45 to +70 &deg;C, against &le;3 per cent for the SLD. The term that moves is the chip, not the source, and it reaches the demodulator as an amplitude change at the rate the housing heats and cools.</p>
<p>Size it once. 400 &micro;W out of the source, 3.5 dB port-to-port, the coil at 0.4 dB, a 50:50 coupler at each end: 36 &micro;W at the detector. Read the 3.5 dB as excess loss on top of a 3 dB split and the same bench delivers 9 &micro;W. The PIN-FET sheet meets that spread with three versions — 0.72, 0.36 and 0.18 V/&micro;W at 4, 8 and 16 &micro;W saturation — so a 36 &micro;W return rules out the first two, and that reading picks the receiver before any decision about the chip.</p>`,
      },
      {
        h2: 'What the three-in-one takes in payment',
        html: `<p>One level out, the arithmetic repeats. The <a href="/products/lkf-spc1310/" class="text-blue-700 underline">SPC1310</a> folds the SLED, coupler and PIN-FET into one package, so the bench drops to two optical parts: transceiver block and chip.</p>
<p>The detector is where the payment lands. Voltage responsivity is 0.067 to 0.086 V/&micro;W against 0.72 V/&micro;W for the discrete PIN-FET at 800 k&Omega; — about nine times less signal for the same light. Transimpedance says it in one figure: 180 to 220 k&Omega; against 800 k&Omega;. Bandwidth holds (&ge;7 MHz against 4 to 10 MHz); noise moves from 0.5 mV to 0.8 mV. Sensitivity is &le;&minus;43 dBm, which at 1310 nm is 0.05 &micro;W, near the 0.03 &micro;W minimum linear power of the discrete module.</p>
<p>Full-temp power stability is &le;5 per cent over &minus;55 to +75 &deg;C against &le;3 per cent for the SLD alone. And one cost never appears as a row: a single failure takes three functions with it.</p>`,
      },
      {
        h2: 'Four lines for the request',
        html: `<ul><li>Wavelength and grade: the good and general columns differ by 5 dB of crosstalk over temperature, and the <a href="/products/lkf-mioc1550/" class="text-blue-700 underline">1550 nm part</a> is the tighter of the two.</li><li>Package letter: Q, E, T or U. That sets the footprint, not the chip.</li><li>Pigtail length against your splice tray. 1.2 m is the standard cut, and a 60 mm housing has less room than it sounds.</li><li>Spectral width, if the source shares the package: &ge;35 nm on the SLD alone, &ge;30 nm on the SPC. Coherence length follows the width, and so does the bias term from Rayleigh backscatter.</li></ul>
<p>Send the coil, the housing envelope and the crosstalk column you can live with, and the rest of the <a href="/products/fiber-optic/" class="text-blue-700 underline">part list</a> follows.</p>`,
      },
    ],
    faq: [
      {
        q: 'My source already holds 12 dB polarization extinction. Can I drop the polarizer?',
        a: 'The polarizer is not there for the source. The cross-polarized wave is made in the coil — LKF-FC60 holds ≥20 dB extinction, FC70 ≥24 dB, FC120 ≥18 dB — and that is what the return light carries. The chip polarizes at the common port, where light passes twice.',
      },
      {
        q: 'The chip is specified at 3.5 dB. My three-part bench measures 2.6 dB. Is the integrated part lossier?',
        a: 'Check the reference plane first. A 3.5 dB figure taken port-to-port includes the 3 dB split; a 2.6 dB figure for the trio alone excludes three splices and two connectors. On one plane the gap usually closes to a few tenths.',
      },
      {
        q: 'Does the 1550 nm part drop into the same package and pigtail?',
        a: 'Yes: Q, E, T and U for both wavelengths, same PM 125/80 µm pigtail at 1.2 m. Its rows are tighter — split 50 ± 1.5 per cent against ± 2, crosstalk −30 dB over temperature against −25, loss variation 0.3 dB against 0.35. The coil changes to PM 1550_80/135.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MIOC1310', href: '/products/lkf-mioc1310/', caption: '1310 nm Y-waveguide chip, 3.5 dB, 1.2 m PM pigtails' },
      { model: 'LKF-MIOC1550', href: '/products/lkf-mioc1550/', caption: '1550 nm Y-waveguide chip, tighter split and crosstalk rows' },
      { model: 'LKF-SPC1310', href: '/products/lkf-spc1310/', caption: 'SLED, coupler and PIN-FET in one package' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'fiber-cutoff-wavelength-coil-design',
    title: 'Cutoff Wavelength and Coil Diameter: The Constraint Most Designs Miss',
    description:
      'Three fibers, three different tests behind one column label, and a 500 m coil whose worst turn sits nearer a single-turn row than any 100-turn one. How to convert cut-off into normalized frequency, why the coil insertion loss row is the real radius limit, and what a 39 to 30 mm bore change costs.',
    date: '2026-11-16',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'One column, three test methods',
        html: `<p>A <strong>cutoff wavelength</strong> row answers one question: at what wavelength the second mode stops being guided. It depends on the glass and on the test, and the test is where these sheets differ. The single-mode sheets print cable cut-off, &lambda;cc, and name the cable. The polarization-maintaining sheets print "cutoff wavelength" with no method. The photonic crystal sheet prints a bound below 1000 nm.</p>
<p>Cable cut-off is measured on 22 m wound into a loop, fiber cut-off on 2 m of loose fiber. The loop is why the number is lower: bending removes the second mode early. A printed &le;1260 nm is therefore not where the glass turns single mode, but where a looped 22 m sample does.</p>
<p>A 500 m coil is a tighter loop with far more of it, which is why <strong>coil diameter design</strong> belongs beside the cut-off row. The fiber numbers below come from the sheets here.</p>`,
      },
      {
        h2: 'The PM sheet gives a window, not a maximum',
        html: `<p>The coil table does not name a communication fiber. It names PM 1310_80/135 for the 500 m and 1,460 m builds, and the <a href="/products/lkf-pm-coil-winding/" class="text-blue-700 underline">sheet behind that designation</a> prints a cut-off window of 1100 to 1290 nm at an operating wavelength of 1310 nm.</p>
<p>A window looks odd until it becomes normalized frequency, where single mode means 2.405 or less. Scaled to 1310 nm, a 1290 nm cut-off gives 2.37, barely under the limit, and 1100 nm gives 2.02, a seventh lower. That span matches the mode field row: 6.0 &plusmn; 0.5 &micro;m is 8.3 per cent either way, against 8.0 per cent for the two V numbers. The window is one confinement number written twice.</p>`,
      },
      {
        h2: 'Where the inner layer actually sits',
        html: `<p>Coil diameter appears on no <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber sheet</a>. Take the 500 m build: bore 39 mm, outside diameter 55 mm, height 8.5 mm, fiber 135 &micro;m coated. The innermost turn runs at 19.5 mm plus half the coating, a centre line of 19.57 mm. The outermost is at 27.5 mm.</p>
<p>Circumference grows from 123 mm to 173 mm across those layers, mean 148 mm, which is where 3,386 turns come from. The worst turn is not the mean turn: it sits 3.6 mm inside the tightest single-turn row on the G652 sheet, 16 mm at 0.05 dB.</p>
<p>So the coil runs 3.6 mm outside a radius where the fiber may lose 0.05 dB, and at 1310 nm where bend loss is below that row's 1550 nm. Both margins are real, and both shrink once turns are counted.</p>`,
      },
      {
        h2: 'Eight turns would spend the whole budget',
        html: `<p>The coil sheet carries an insertion loss row: 0.4 dB maximum over 500 m, splices included. That is 0.8 dB per kilometre, 0.0001 dB per turn at the inner radius. Set it beside the <a href="/products/lkf-g652-low-loss/" class="text-blue-700 underline">G652 low-loss</a> bend rows.</p>
<table><thead><tr><th>Row</th><th>Radius</th><th>Turns</th><th>Allowance</th><th>Per turn</th></tr></thead><tbody><tr><td>G652, 1550 nm</td><td>16 mm</td><td>1</td><td>&le;0.05 dB</td><td>0.05 dB</td></tr><tr><td>G652, 1550 nm</td><td>25 mm</td><td>100</td><td>&le;0.05 dB</td><td>0.0005 dB</td></tr><tr><td>500 m coil, 1310 nm</td><td>19.6 to 27.5 mm</td><td>3,386</td><td>&le;0.4 dB</td><td>0.0001 dB</td></tr></tbody></table>
<p>Take the 16 mm row at face value. Eight turns at 0.05 dB is the whole 0.4 dB, and eight turns of 123 mm is 0.98 m of fiber. A coil losing that much per turn fails before the second layer.</p>
<p>Read the other way, the coil runs about 500 times tighter per turn than the handling row. That is the number the design lives under. The bend table confirms the fiber survives winding and potting, not what radius a coil may use.</p>`,
      },
      {
        h2: '30 mm bore, same fiber, 1.1 dB on the bench',
        html: `<p>A <a href="/products/lkf-fs60/" class="text-blue-700 underline">gyro</a> that measured 0.10 &deg;/h last month has to fit a 50 mm housing. Bore goes to 30 mm, wall stays 8.5 mm, outside diameter 47 mm, 1.5 mm left on each side. The fiber is unchanged. The first build comes back at 1.1 dB against the 0.4 dB row.</p>
<p>Three things moved. Turn count rose from 3,386 to 4,134, a fifth more turns at the same loss per turn. The innermost layer moved to 15.07 mm, 0.9 mm inside the smallest single-turn row on the G652 sheet. And the whole winding turns 4.5 mm closer to the axis.</p>
<p>The trap is blaming cut-off. It did not move, the fiber is still single mode at 1310 nm, and a tighter bend strips the second mode harder rather than softer. What changed is the radius the fundamental must survive: a loss problem, not a mode count problem.</p>`,
      },
      {
        h2: 'Macro-bend ends where the bobbin begins',
        html: `<p>Two mechanisms share the name and answer to different variables. Macro-bend is a whole turn at a radius and falls exponentially with it, which is why the limits above move two orders of magnitude between 25 mm and 16 mm. Micro-bend is the axial ripple from the coating and the bobbin surface; its scale is the fiber diameter, not the coil diameter.</p>
<p>Cut-off decides which one a fiber is more exposed to. At the 1290 nm end of the window the mode runs at 2.37 and stays inside the cladding. At 1100 nm it runs at 2.02, the field reaches into the coating, and a bobbin finish that was irrelevant becomes a loss term. Both are in specification and behave differently on one machine.</p>`,
      },
      {
        h2: 'Three lines for the drawing',
        html: `<ul><li>Which cut-off, by method: 2 m loose and 22 m looped, both values</li><li>The bend row in full: radius, turns and wavelength, since per turn and per hundred turns differ by two orders</li><li>Insertion loss measured on the wound coil at the operating wavelength, not on a mandrel</li></ul>
<p>The third line is the one that holds: it contains the radius, the turn count, the coating and the process in one measurement, and the gyro budget is written against it. Send the bore and the length for a new coil and you get back the turn count and the loss that goes with them.</p>`,
      },
    ],
    faq: [
      {
        q: 'My fiber is rated 1250 nm and I run at 1310 nm. Is 60 nm enough margin?',
        a: 'The margin is larger than 60 nm in a coil, not smaller. Cable cut-off is already measured with the fiber bent, and a coil bends it further, so the second mode is stripped before the printed wavelength. The risk is on the other side: too much margin at the fundamental means a loosely guided mode and higher loss on a rough bobbin. Judge the winding by its insertion loss row rather than by the cut-off gap.',
      },
      {
        q: 'Does a smaller coil make the fiber single mode?',
        a: 'It helps, and it is not free. The second mode has the wider field, so it feels the bend first and disappears at a longer wavelength than the sheet states. The fundamental feels the same mechanism with less amplitude, and its loss grows exponentially as the radius falls. A tighter coil buys mode purity with loss, and the loss lands on the insertion loss row.',
      },
      {
        q: 'Can I use the 1550 nm fiber in a 1310 nm coil?',
        a: 'Only if its cut-off is below the operating wavelength, and then the mode field no longer matches the rest of the bench. A 1550 nm design has a larger field, so splices to a 1310 nm PM pigtail and the coupling into the integrated optic both lose more than the fiber gain returns. The coil table prints PM 1310_80/135 for the 500 m and 1,460 m builds for that reason.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-G652', href: '/products/lkf-g652-low-loss/', caption: 'Low-loss single-mode fiber, full bend table' },
      { model: 'LKF-PM', href: '/products/lkf-pm-coil-winding/', caption: 'Coil-winding Panda PM fiber, 1100 to 1290 nm cut-off' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, 60 by 60 by 30 mm, 150 g' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'g652d-vs-g657a2-small-coils',
    title: 'G652D vs G657A2 for Small Coils: Bending Loss Decides',
    description:
      'The two sheets share a cut-off wavelength, a cladding diameter and a proof test, and differ in one place: how small a radius the supplier will sign for. G652D stops at a 16 mm single turn, G657A2 reaches 7.5 mm. What that gap costs in a 70 by 50 mm package, and why a missing row is not a zero.',
    date: '2026-11-15',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'Most rows are the same, and they do not decide anything',
        html: `<p>For a small coil, the <strong>G652D vs G657A2</strong> question is a question about radius, not about loss. Put both sheets side by side and most rows match. Cable cut-off is 1260 nm or shorter on both, so both run single mode at 1310 nm. Cladding is 125.0 &plusmn; 0.7 &micro;m and proof test is 9.0 N at 100 kpsi on both. Attenuation differs by 0.01 dB/km, 0.34 against 0.35 at 1310 nm and 0.20 against 0.21 at 1550 nm. Over 500 m that gap is 0.005 dB.</p>
<p>The bend table is where they part. It is not a list of losses but a list of radii the supplier will sign for, and one of these fibers is sold as bend-insensitive because its signature reaches further.</p>`,
      },
      {
        h2: 'Read the bend table as a radius ladder',
        html: `<p>Four fibers, sorted by the smallest radius that carries a single-turn number at 1550 nm:</p>
<table><thead><tr><th>Fiber</th><th>Deepest single turn, 1550 nm</th><th>Loss there</th><th>MFD at 1550 nm</th><th>Cladding non-circularity</th></tr></thead><tbody><tr><td>G652D</td><td>16 mm</td><td>&le;0.05 dB</td><td>9.8 to 10.8 &micro;m</td><td>&le;1.0%</td></tr><tr><td>G657A1</td><td>10 mm</td><td>&le;0.5 dB</td><td>9.8 to 10.8 &micro;m</td><td>&le;0.7%</td></tr><tr><td>G657A2</td><td>7.5 mm</td><td>&le;0.5 dB</td><td>9.3 to 10.3 &micro;m</td><td>&le;0.7%</td></tr><tr><td>G657B3</td><td>5 mm</td><td>&le;0.15 dB</td><td>9.1 to 10.1 &micro;m</td><td>&le;0.7%</td></tr></tbody></table>
<p>The loss column is not comparable across rows because the radius is not the same. G652D allows 0.05 dB at 16 mm. G657A2 allows 0.5 dB at 7.5 mm, ten times the loss at less than half the radius. Read as a ladder, the table says one thing: G657A2 is specified where G652D has no entry.</p>
<p>One trap. The 100-turn rows are not single turns. 100 turns at 25 mm is 15.7 m, and 0.05 dB across 15.7 m is 0.0032 dB/m. Compare 10 turns at 15 mm: 0.94 m, 0.03 dB, or 0.032 dB/m. The second is ten times larger on a shorter sample, and neither is wrong.</p>`,
      },
      {
        h2: 'A missing row is not a zero',
        html: `<p>The G652D sheet has no single-turn row below 16 mm. It does not say the fiber fails at 10 mm. It says nothing. Those are different statements, and only one of them survives a design review.</p>
<p>The missing number can be estimated. G657A1 carries two single-turn points: 0.5 dB at 10 mm and 0.005 dB per turn at 15 mm, from its 10-turn row. That is a factor of 100 across 5 mm, so loss rises about 2.5 times per millimetre of shrinking radius. G652D has the same 1550 nm mode field, 9.8 to 10.8 &micro;m, so the same slope is a fair guess. At 10 mm it puts <a href="/products/lkf-g652/" class="text-blue-700 underline">G652D</a> near 12 dB per turn.</p>
<p>Twelve decibels per turn is not a design value. It is a sign the model has left the measured region. Between 16 and 10 mm, G652D performance is undefined, and an undefined row cannot be quoted in a contract.</p>`,
      },
      {
        h2: 'Six turns at 10 mm in a 70 by 50 by 14 mm box',
        html: `<p>A 1x2 coupler goes into a 70 by 50 by 14 mm housing with 2 m of pigtail per port. The fiber folds into a racetrack, and the corners are the only place the radius gets small. Count them as six equivalent full turns at 10 mm:</p>
<ul><li>G657B3: 0.03 dB times six, 0.18 dB</li><li><a href="/products/lkf-g657a2/" class="text-blue-700 underline">G657A2</a>: 0.10 dB times six, 0.60 dB</li><li>G657A1: 0.50 dB times six, 3.0 dB</li><li>G652D: no specified value at this radius</li></ul>
<p>Widen the corners to 12 mm and every number falls, but the ranking does not change. The point is that 0.60 dB and 3.0 dB are usable numbers on an order while the fourth line is not a number at all. A buyer comparing price per metre is comparing these two on the one row where neither is defined.</p>`,
      },
      {
        h2: 'What a tighter mode field costs at the splice',
        html: `<p>G657A2 pays for its bend performance with a smaller mode field: 9.3 to 10.3 &micro;m at 1550 nm against 9.8 to 10.8 &micro;m for G652D. Splice the two and the fields no longer match. With centred fields the Gaussian mismatch costs 0.011 dB at the middle of both ranges, 0.097 dB at the worst pairing.</p>
<p>Over one hundred splices that is 1.1 dB typical and 9.7 dB worst case. Most assemblies have fewer than ten joints, where the effect is smaller than a cleave angle. Budget for it only when a design runs to hundreds of joints.</p>`,
      },
      {
        h2: 'Where neither fiber belongs',
        html: `<p>Both are <a href="/products/fiber-optic/" class="text-blue-700 underline">communication fibers</a>. A FOG sensing coil is wound from polarization-maintaining fiber, and the coil table prints what it wants: PM 1310_80/135 for the 500 m and 1,460 m builds. Neither holds polarization, so neither replaces a sensing coil whatever the bend numbers say.</p>
<p>Their place is the rest of the bench: source and detector pigtails, coupler legs, delay spools, and the lead-in between a coil and its integrated optic. That is where a small package forces a small radius, which is why the bend table decides.</p>
<p>If the radius truly reaches 5 mm, G657A2 stops being enough and the answer is <a href="/products/lkf-g657b3/" class="text-blue-700 underline">G657B3</a> at 0.15 dB per turn. The cost lands on the reel: 25.2 km maximum delivery against 50.4 km, so a long run needs more of the splices the previous section was about.</p>`,
      },
      {
        h2: 'Six lines for the purchase order',
        html: `<p>None of them is the fiber grade:</p>
<ul><li>The smallest radius the package forces, in mm</li><li>Equivalent turns at that radius, not total length</li><li>The wavelength you will measure at</li><li>Storage and operating temperature</li><li>What it will be spliced to, and how many joints</li><li>Acceptance method, one-turn loss or wound assembly loss</li></ul>
<p>The last line matters most. A one-turn measurement on a mandrel and a measurement of the finished assembly are different tests. A supplier can pass the first while the assembly fails the second. Decide which one you accept before the order goes out.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I use G652D at a 10 mm radius if the sample measures fine?',
        a: 'You can, and you will be relying on that one piece rather than on a guarantee. A measured value belongs to the reel you tested; the next reel carries no obligation to repeat it. If the radius is fixed by the package, the number written on the drawing should come from a sheet that specifies it, which means G657A2 at 0.1 dB per turn rather than a note saying the prototype worked.',
      },
      {
        q: 'Is G657A2 always better than G657A1?',
        a: 'Only below about 10 mm. Both reach the same 1260 nm cut-off and both are single mode at 1310 nm, but G657A1 keeps the wider mode field of G652D, 9.8 to 10.8 µm at 1550 nm, so its splices are easier. Run the A2 slope backwards to 15 mm and you get 0.004 dB per turn against the 0.005 dB per turn implied by the A1 ten-turn row. The two are inside measurement noise. Pay for A2 when the package actually bends below 10 mm.',
      },
      {
        q: 'Do I need bend-insensitive fiber for a 40 mm diameter FOG coil?',
        a: 'A 40 mm diameter is a 20 mm radius, which is outside the small-radius region these tables argue about, so bending is not the constraint there. The larger point is that a FOG sensing coil is wound from polarization-maintaining fiber, not from either of these, so the question only applies to the pigtails and the lead-in around the coil.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-G652', href: '/products/lkf-g652/', caption: 'Low-water-peak single-mode fiber, 16 mm bend spec' },
      { model: 'LKF-G657A2', href: '/products/lkf-g657a2/', caption: 'Bend-insensitive single-mode fiber, 7.5 mm' },
      { model: 'LKF-G657B3', href: '/products/lkf-g657b3/', caption: 'Ultra bend-insensitive single-mode fiber, 5 mm' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'pm-pcf-radiation-and-hydrogen',
    title: 'PM Photonic Crystal Fiber Under Radiation and Hydrogen: Where Panda Fiber Stops',
    description:
      'A PM photonic crystal fiber claims radiation and hydrogen resistance in one line of prose and prints no row for either. What the pure silica core removes, what a 2.0 dB/km ceiling costs a coil at 500 m and at 1,460 m, and the three rows the sheet does not have.',
    date: '2026-11-14',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'Two claims, no rows',
        html: `<p>A <strong>PM photonic crystal fiber</strong> makes two claims in one line of prose: hydrogen damage resistance and radiation resistance. Look for rows underneath and there are none. No dose, no induced attenuation, no hydrogen pressure, no wavelength. What the sheet gives instead is why the claims exist: one material, silica, and polarization held by shape, not by doped stress rods.</p>
<p>The useful question is not how radiation hard it is, but what the material change removes, what it costs, and which rows stopped existing. It removes the dopant defects that darken a fiber, it costs 0.70 dB on a 500 m coil, and three rows needed to wind a coil are gone.</p>`,
      },
      {
        h2: 'What darkens a fiber, and what does not',
        html: `<p>Induced loss at 1310 and 1550 nm is not a property of silica but of what was added to it. Germanium in the core and boron in the stress rods are the sites that trap charge under ionizing dose, and the drawing defects around them absorb light afterwards. Panda needs both: a doped core for the index, two borosilicate rods for the birefringence.</p>
<p>The <a href="/products/lkf-pm-pcf/" class="text-blue-700 underline">photonic crystal fiber</a> has neither. Pure silica core, birefringence from the shape of the core and the holes around it. No germanium to darken, no boron rod to go grey, and that is structural rather than a property of one preform.</p>
<p>One caveat. Air holes are internal surface, and surface defects are color centers too, so the material removes the dopant path and not the surface one.</p>`,
      },
      {
        h2: 'Three sheets, seven rows',
        html: `<p>Set it beside the two Panda grades. Seven rows separate them.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Row</th>
      <th class="py-2 pr-4 font-semibold">PM-PCF</th>
      <th class="py-2 pr-4 font-semibold">Panda, coil grade</th>
      <th class="py-2 pr-4 font-semibold">Panda, waveguide grade</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Attenuation</td><td class="py-2 pr-4">2.0 dB/km max, at 1550</td><td class="py-2 pr-4">0.6 dB/km max, no wavelength</td><td class="py-2 pr-4">0.6 dB/km max</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Crosstalk</td><td class="py-2 pr-4">-28 dB over 100 m</td><td class="py-2 pr-4">-30 dB over 4 m and 100 m</td><td class="py-2 pr-4">-30 dB over 1 km</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Mode field diameter</td><td class="py-2 pr-4">no row</td><td class="py-2 pr-4">6.0 &#177; 0.5 &#181;m</td><td class="py-2 pr-4">6.0 &#177; 0.5 &#181;m</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Coating</td><td class="py-2 pr-4">250 &#177; 10 &#181;m acrylic</td><td class="py-2 pr-4">245 &#177; 5 &#181;m UV acrylic</td><td class="py-2 pr-4">245 &#177; 5 &#181;m UV acrylic</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Proof test</td><td class="py-2 pr-4">no row</td><td class="py-2 pr-4">100 kpsi</td><td class="py-2 pr-4">100 kpsi</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Operating temperature</td><td class="py-2 pr-4">no row</td><td class="py-2 pr-4">-45 to +85 &#176;C</td><td class="py-2 pr-4">-45 to +85 &#176;C</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Core</td><td class="py-2 pr-4">pure silica</td><td class="py-2 pr-4">doped silica</td><td class="py-2 pr-4">doped silica</td></tr>
  </tbody>
</table>
<p>The 2.0 is stated at 1550 nm; the Panda 0.6 sits on a 1310 sheet with no wavelength on the row, so take 3.3 times as a floor, not a measurement.</p>`,
      },
      {
        h2: 'What the loss costs, and why length is the variable',
        html: `<p>A 500 m coil at 2.0 dB/km eats 1.0 dB. The same coil in coil-grade Panda eats 0.30 dB. The extra 0.70 dB is a power ratio of 0.85, so 15% of the light is gone before anything radiates the fiber, and shot-noise limited ARW follows one over the square root of power: 8% worse.</p>
<p>The penalty scales with length:</p>
<ul class="list-disc pl-6 space-y-2">
<li>500 m: 0.70 dB, 15% lost, ARW 8% worse</li>
<li>1,460 m: 2.0 dB, 37% lost, ARW 26% worse</li>
<li>2,220 m: 3.1 dB, 51% lost, ARW 43% worse</li>
</ul>
<p>The 1,460 m coil is the 1550 nm part, 75 mm bore and 93 mm outside diameter, and the coil table pairs it with a 0.015 &#176;/h target. There it spends two decibels before the payload sees a single rad, and two decibels is more than a third of the light. Above 1.5 km it is the wrong fiber at any dose.</p>`,
      },
      {
        h2: 'The two decibels that never grow',
        html: `<p>The PCF crosstalk row reads -28 dB over 100 m, which is 10<sup>-2.8</sup> divided by 100, or 1.6 &#215; 10<sup>-5</sup> per metre. Coil grade at 100 m gives 1.0 &#215; 10<sup>-5</sup>; waveguide grade, printed per kilometre, 1.0 &#215; 10<sup>-6</sup>.</p>
<p>Against <a href="/products/lkf-pm-waveguide/" class="text-blue-700 underline">waveguide grade</a> the PCF holds polarization 16 times worse per metre, the price of shape birefringence against borosilicate rods. Against <a href="/products/lkf-pm-coil-winding/" class="text-blue-700 underline">coil grade</a> it is 1.6 times worse, or 2 dB, and that does not grow with length because both rows are quoted over 100 m. A 500 m coil lands at -21 dB with the PCF and -23 dB with the Panda; at 2,220 m, -14.5 and -16.5.</p>
<p>So loss multiplies by length while polarization holding stays a fixed 2 dB, making crosstalk the larger gap only on a short coil.</p>`,
      },
      {
        h2: 'Hydrogen comes in through the coating',
        html: `<p>Both wear the same family of coating: 250 &#177; 10 &#181;m acrylic on the PCF, 245 &#177; 5 &#181;m dual layer UV acrylic on the Panda. Under dose an organic coating is both a permeation path and a hydrogen source, and no glass composition closes that path. Pure silica changes the other half: hydrogen damages by reaching a defect and staying there, and the PCF offers fewer places to stay.</p>
<p>That is a real difference and still not a number. Neither PM sheet has a hydrogen row, and the one hydrogen figure here belongs to a telecom single mode fiber: 1383 nm after aging, with no row before aging, so no delta can be subtracted. 1383 nm is also the OH peak, a wavelength no FOG uses.</p>`,
      },
      {
        h2: 'Five things to put in the RFQ',
        html: `<ul class="list-disc pl-6 space-y-2">
<li>Induced attenuation against dose at your wavelength, with dose rate, temperature, and whether it was read in place or after recovery.</li>
<li>A hydrogen test at your pressure and temperature, read at 1310 or 1550 nm, not 1383 nm.</li>
<li>Mode field diameter. The sheet prints core axes of 5 &#177; 0.3 and 7 &#177; 0.3 &#181;m: geometry, not mode, and a 1.4 aspect ratio will not meet a round 6.0 &#181;m mode without measured loss.</li>
<li>Proof test tension. Panda prints 100 kpsi; this sheet prints nothing, and the winder needs a number before it pulls.</li>
<li>Operating temperature against -45 to +85 &#176;C, and the coating identity, which is the hydrogen door.</li>
</ul>
<p>Send the dose, the coil length and the wavelength. Those three decide between this fiber and a Panda coil, and the <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices range</a> lists both next to the equipment that winds them.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I splice PM photonic crystal fiber to a Panda pigtail?',
        a: 'Physically yes, but budget a measured loss rather than a calculated one. The PCF sheet gives core axes of 5 and 7 µm and no mode field row, while Panda gives a 6.0 µm mode. Core diameter is not mode field, and an elliptical core makes an elliptical mode. Air holes also collapse if the arc is too hot, so the splice recipe is part of the qualification, not an afterthought.',
      },
      {
        q: 'Does radiation induced loss anneal out?',
        a: 'Part of it does. Some color centers bleach at room temperature, some anneal faster with light travelling in the fiber, and the remainder is permanent. No PM sheet in this catalogue separates the two. If a link budget depends on it, ask for induced loss at end of life and again after a recovery period, then size the budget on the second number.',
      },
      {
        q: 'If my dose is modest, is the PCF still the right call?',
        a: 'Run the loss first. A 1,460 m coil pays 2.0 dB, which is 26% more ARW, plus a flat 2 dB of polarization holding, to buy hardness you may not need. Below a few hundred metres the same fiber is reasonable because the penalty shrinks with length. Above a kilometre the burden of proof moves onto the dose figure, and this sheet does not print one.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-PM PCF', href: '/products/lkf-pm-pcf/', caption: 'Pure silica PM photonic crystal fiber, shape birefringence, beat length 3.0 mm max at 1550 nm' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'pm-fiber-coil-grade-vs-waveguide-grade',
    title: 'Coil-Grade vs Waveguide-Grade Panda Fiber: What Actually Changes',
    description:
      'A coil-grade and a waveguide-grade Panda fiber share twelve rows on their spec sheets and print the same value on ten of them. Where the grade really differs, why the crosstalk units hide it, and the one property neither sheet has a row for.',
    date: '2026-11-13',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'Two grades, one model number',
        html: `<p>A <strong>coil-grade</strong> and a <strong>waveguide-grade</strong> Panda fiber sit in the same catalogue under the same model number, LKF-PM, and their two specification tables share twelve rows. Ten of those rows print identical values. If you are crossing the grade line expecting better glass, the tables do not support that purchase.</p>
<p>What changes is where the fiber gets cut. A coil is 500 to 2,220 m of one continuous piece, spliced at both ends and wound under tension. A waveguide pigtail is 1 to 2 m with one face polished flat against a chip. The grade is the acceptance test that goes with each ending. Below: the row-by-row diff, the one calculation that makes the crosstalk rows comparable, and the case where the two grades swap without changing the optics.</p>`,
      },
      {
        h2: 'Twelve shared rows, ten identical values',
        html: `<p>The <a href="/products/lkf-pm-coil-winding/" class="text-blue-700 underline">coil-winding grade</a> and the <a href="/products/lkf-pm-waveguide/" class="text-blue-700 underline">waveguide grade</a>, side by side. The verdict column is the part that usually gets skipped.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Row</th>
      <th class="py-2 pr-4 font-semibold">Coil grade</th>
      <th class="py-2 pr-4 font-semibold">Waveguide grade</th>
      <th class="py-2 pr-4 font-semibold">Verdict</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Cutoff wavelength</td><td class="py-2 pr-4">1100 to 1290 nm</td><td class="py-2 pr-4">1100 to 1290 nm</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Mode field diameter</td><td class="py-2 pr-4">6.0 &#177; 0.5 &#181;m</td><td class="py-2 pr-4">6.0 &#177; 0.5 &#181;m</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Attenuation</td><td class="py-2 pr-4">0.6 dB/km max</td><td class="py-2 pr-4">0.6 dB/km max</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Beat length</td><td class="py-2 pr-4">2.5 to 4.0 mm</td><td class="py-2 pr-4">3.0 mm max</td><td class="py-2 pr-4">Shape differs</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Crosstalk</td><td class="py-2 pr-4">-30 dB over 4 m and 100 m</td><td class="py-2 pr-4">-30 dB over 1 km</td><td class="py-2 pr-4">Units differ</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Cladding diameter</td><td class="py-2 pr-4">125 &#177; 1 &#181;m</td><td class="py-2 pr-4">125 &#177; 1 &#181;m</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Coating diameter</td><td class="py-2 pr-4">245 &#177; 5 &#181;m</td><td class="py-2 pr-4">245 &#177; 5 &#181;m</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Cladding non-circularity</td><td class="py-2 pr-4">1.0% max</td><td class="py-2 pr-4">1.0% max</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Core to cladding concentricity</td><td class="py-2 pr-4">0.5 &#181;m max</td><td class="py-2 pr-4">0.5 &#181;m max</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Coating structure</td><td class="py-2 pr-4">dual-layer UV acrylic</td><td class="py-2 pr-4">dual-layer UV acrylic</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Operating temperature</td><td class="py-2 pr-4">-45 to +85 &#176;C</td><td class="py-2 pr-4">-45 to +85 &#176;C</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Proof test</td><td class="py-2 pr-4">100 kpsi</td><td class="py-2 pr-4">100 kpsi</td><td class="py-2 pr-4">Same</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Operating wavelength</td><td class="py-2 pr-4">1310 nm</td><td class="py-2 pr-4">not quoted</td><td class="py-2 pr-4">Coil sheet only</td></tr>
  </tbody>
</table>
<p>Two rows do not match, and only one of them is a difference in the glass. Beat length is a window on one sheet and a ceiling on the other. Crosstalk is the same -30 dB printed against three different lengths. The second row needs the arithmetic.</p>`,
      },
      {
        h2: 'Crosstalk is a rate, and the length is a guess about you',
        html: `<p>Each row reads -30 dB. Let h be the coupling per metre, and a measurement over a length L is 10 log(hL). Solve for h and the three rows separate fast:</p>
<ul class="list-disc pl-6 space-y-2">
<li>4 m: 10<sup>-3</sup> / 4 = 2.5 &#215; 10<sup>-4</sup> per metre</li>
<li>100 m: 10<sup>-3</sup> / 100 = 1.0 &#215; 10<sup>-5</sup> per metre</li>
<li>1 km: 10<sup>-3</sup> / 1000 = 1.0 &#215; 10<sup>-6</sup> per metre</li>
</ul>
<p>The widest pair differs by 250 times while printing the same number. Put each rate onto the length you use. A 1.5 m pigtail at the per-kilometre rate reaches 1.5 &#215; 10<sup>-6</sup>, which is -58 dB: a figure no extinction ratio bench resolves, from a row that cannot reject a pigtail on its own. A 500 m piece at the 100 m rate reaches 5 &#215; 10<sup>-3</sup>, or -23 dB, and the 2,220 m piece reaches -16.5 dB. The <a href="/products/lkf-fc/" class="text-blue-700 underline">coil range</a> runs 500, 1,460 and 2,220 m, so the 100 m row is the only one on that sheet written for a coil. Quote the row whose length sits closest to yours.</p>`,
      },
      {
        h2: 'The endface has no row',
        html: `<p>Polishing is the operation a pigtail gets and a coil never does, and neither table has a line for it. Both tables do carry the two rows that decide how a polished face behaves: cladding non-circularity at 1.0% or less and core to cladding concentricity at 0.5 &#181;m or less. Identical limits on both grades.</p>
<p>Those limits turn into coupling loss once the part is aligned on its outside diameter. A core sitting 0.5 &#181;m off the cladding centre arrives 0.5 &#181;m off the waveguide it is butted against. Against a 3.0 &#181;m mode radius, Gaussian overlap gives exp(-d&#178;/w&#178;), which is 0.12 dB. Two parts at opposite ends of the tolerance lose 0.48 dB. One percent ovality on a 125 &#181;m cladding is 1.25 &#181;m of diameter difference, and an oval seated in a V-groove changes height as the part is turned, so the alignment moves with rotation.</p>
<p>None of that is a grade difference. It is a tolerance you inherit from either sheet.</p>`,
      },
      {
        h2: 'Thursday, two thousand metres on the shelf',
        html: `<p>There are 2,000 m of coil grade left on a spool from a cancelled order, and 200 waveguide pigtails are due Friday. Run the numbers first. At 1.5 m, even the loosest rate on the coil sheet gives 3.75 &#215; 10<sup>-4</sup>, or -34 dB. Attenuation ceilings match at 0.6 dB/km. Cutoff windows match. Cladding and coating rows match. Optically the leftover spool works.</p>
<p>One row rejects it. The coil window runs to 4.0 mm at the loose end, the waveguide sheet stops at 3.0 mm, so a fiber drawn at 3.8 mm passes one sheet and fails the other before anything is cut.</p>
<p>The answer is not in the optics anyway. Nobody has polished that spool and measured extinction ratio on a finished face. Order the waveguide grade and the supplier carries that proof. Use the leftover and you carry it.</p>`,
      },
      {
        h2: 'Five lines for the order',
        html: `<ul class="list-disc pl-6 space-y-2">
<li>Crosstalk at your length, or h per metre, with the length it was measured over.</li>
<li>Beat length in the shape your design needs: a window to control a draw, a ceiling to protect a bend.</li>
<li>Cladding and coating from the drawing. The coil sheet description says the diameter was cut from 165 to 135 &#181;m while its own table row still prints 245 &#177; 5 &#181;m.</li>
<li>Extinction ratio measured on the polished pigtail, at your polish angle and your length. Neither sheet has this row.</li>
<li>Who qualifies the polish, and on how many pieces per lot.</li>
</ul>
<p>The <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices range</a> lists both Panda grades next to the coils they feed. Send the length, the window and the polish spec, and the grade question answers itself.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I wind a coil from waveguide-grade fiber?',
        a: 'The waveguide sheet description says the fiber is suitable for both winding and polishing, and the two grades share the same cladding, coating and proof test rows. What it does not print is a beat-length window, only a ceiling of 3.0 mm, and it prints no operating wavelength row at all. If your coil design was built around the 2.5 to 4.0 mm window, you are changing one variable without a number to put on it.',
      },
      {
        q: 'Does polishing change the crosstalk?',
        a: 'It can, and no row on either sheet covers it. Polishing strips the coating and releases part of the cladding stress state at the endface, so the extinction ratio you measure on the finished pigtail is the only number that includes the operation. Ask for it at your length and your polish angle, not on a one kilometre fiber sample.',
      },
      {
        q: 'Why not buy one fiber and use it for both?',
        a: 'Length. A 1.5 m pigtail and a 2,220 m coil cannot share one acceptance test. The per-metre rate that screens a coil is 250 times looser than the per-kilometre rate that screens a pigtail, and both rows read -30 dB on the page.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-PM', href: '/products/lkf-pm-coil-winding/', caption: 'Coil-winding Panda PM fiber, beat length 2.5 to 4.0 mm, crosstalk screened at 4 m and 100 m' },
      { model: 'LKF-PM', href: '/products/lkf-pm-waveguide/', caption: 'Waveguide-grade Panda PM fiber, beat length 3.0 mm or less, polishable pigtail stock' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'pm-fiber-beat-length-selection',
    title: 'PM Fiber Beat Length: Choosing 1310 nm or 1550 nm for FOG Coils',
    description:
      'A beat length is only half a specification; the other half is the wavelength it was measured at. What the 2.5 to 4.0 mm window actually guarantees, why two crosstalk rows on the same sheet cannot both hold, and where the coil table makes the switch.',
    date: '2026-11-12',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'Half a specification',
        html: `<p>A <strong>PM fiber beat length</strong> number is only half a specification. The other half is the wavelength it was measured at, and that half is usually missing from the purchase order. A 1,460 m coil arrives with a certificate reading 3.4 mm. The order meant 3.4 mm at 1310 nm, because the last 500 m coil was written that way, and this one runs at 1550. Nobody was wrong. The ruler moved.</p>
<p>Three questions decide the window: how much fiber the coil needs, what loop loss the optics can carry, and which rows were measured where you intend to run.</p>`,
      },
      {
        h2: 'Beat length is a birefringence in disguise',
        html: `<p>Beat length is the distance over which the two polarization modes slip one full cycle out of phase: L<sub>B</sub> = &#955; / B, with B the birefringence. Invert it and the sheet becomes a birefringence value. At 1310 nm, a 2.5 mm beat length is B = 5.2 &#215; 10<sup>-4</sup>, and 4.0 mm is 3.3 &#215; 10<sup>-4</sup>. The <a href="/products/lkf-pm-coil-winding/" class="text-blue-700 underline">coil-winding Panda fiber</a> quotes exactly that window, 2.5 to 4.0 mm.</p>
<p>Read it as a range of B, not a tolerance around one value. The ends differ by 1.6 times, and coupled-mode theory puts the coupling rate against the square of the beat length, so the loose end moves light about 2.6 times faster. Two coils pass the same inspection and behave differently at the same kink.</p>`,
      },
      {
        h2: 'The same fiber at the other window',
        html: `<p>Hold B fixed and change the wavelength. L<sub>B</sub> = &#955;/B scales with &#955;, so 1550/1310 = 1.18 turns a 3.4 mm beat length into 4.0 mm and lifts the coupling rate 1.4 times. The fiber did not degrade. The same birefringence buys less phase per millimetre.</p>
<p>That is why a bound and a window cannot be compared by their numbers. The <a href="/products/lkf-pm-waveguide/" class="text-blue-700 underline">waveguide Panda fiber</a> prints 3.0 mm or less with no wavelength column; at 1310 nm that means B of at least 4.4 &#215; 10<sup>-4</sup>, tighter than a 2.5 to 4.0 mm window whose worst case is 3.3 &#215; 10<sup>-4</sup>. The photonic crystal fiber prints 3.0 mm at 1550 nm, B of at least 5.2 &#215; 10<sup>-4</sup>: the tight end of the Panda window, at the harder wavelength.</p>`,
      },
      {
        h2: 'Two crosstalk rows that cannot both be true',
        html: `<p>The coil-winding sheet prints crosstalk twice: -30 dB or better over 4 m, and -30 dB or better over 100 m. With h the coupling per metre, a reading over length L is 10 log(hL). Two rows at the same value across a 25 times length change cannot share one h.</p>
<p>Take 4 m at face value: h = 10<sup>-3</sup>/4 = 2.5 &#215; 10<sup>-4</sup> per metre. Apply it to 100 m and the answer is -16 dB. For the 100 m row to read -30 dB, h has to be 1.0 &#215; 10<sup>-5</sup>, twenty-five times smaller. The rows come from different measurements, a short sample on a bench and a wound length on a spool. Push the 4 m value out to a 500 m coil and you get -9 dB, which nothing ships with. Treat 4 m as screening and quote the length you will wind.</p>`,
      },
      {
        h2: 'The coil table picked the window first',
        html: `<p>The <a href="/products/lkf-fc/" class="text-blue-700 underline">coil range</a> answers the wavelength question before you open the fiber sheet.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Coil</th>
      <th class="py-2 pr-4 font-semibold">Window</th>
      <th class="py-2 pr-4 font-semibold">Fiber length</th>
      <th class="py-2 pr-4 font-semibold">Insertion loss</th>
      <th class="py-2 pr-4 font-semibold">Extinction ratio</th>
      <th class="py-2 pr-4 font-semibold">Target</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">FC60</td><td class="py-2 pr-4">1310 nm</td><td class="py-2 pr-4">500 m</td><td class="py-2 pr-4">0.4 dB or less</td><td class="py-2 pr-4">20 dB or more</td><td class="py-2 pr-4">0.1 &#176;/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">FC98</td><td class="py-2 pr-4">1550 nm</td><td class="py-2 pr-4">1,460 m</td><td class="py-2 pr-4">0.7 dB or less</td><td class="py-2 pr-4">20 dB or more</td><td class="py-2 pr-4">0.015 &#176;/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">FC120</td><td class="py-2 pr-4">1550 nm</td><td class="py-2 pr-4">2,220 m</td><td class="py-2 pr-4">1.5 dB or less</td><td class="py-2 pr-4">18 dB or more</td><td class="py-2 pr-4">0.003 &#176;/h</td></tr>
  </tbody>
</table>
<p>Divide insertion loss by length and the rows line up at 0.8, 0.48 and 0.68 dB/km. The 500 m coil spends more per kilometre than the 0.6 dB/km ceiling on the fiber sheet, so this row measures the assembly, splices included. Compare it with your loop budget, not the fiber sheet.</p>
<p>The switch is not free. Sagnac phase per unit rate goes as 1/&#955;, so 1550 gives 15% less signal at the same radius and length. Only the long coils pay that back.</p>`,
      },
      {
        h2: 'Where a coil really loses polarization',
        html: `<p>A 500 m coil sits on a 39/55 mm bore, a 23.5 mm mean radius, 0.17% strain on the outer glass held constant turn after turn. Constant strain shifts the birefringence a little. It does not move power between the axes, because coupling needs a perturbation that varies on the scale of the beat length.</p>
<p>That scale is about 3 mm. One turn is 148 mm, fifty times too long to phase-match, and curvature alone would need a 0.48 mm radius, below any radius the glass survives. So the coil's own bend is not the failure. The events that couple are short: a kink at a winding step, a tie that pinches, a bubble in the adhesive, a splice sleeve over a 5 mm radius.</p>
<p>The worst few millimetres decide the coil, which is what the 2.5 to 4.0 mm window hides: a section at 4.0 mm couples 2.6 times faster, at exactly the point where the kink is.</p>`,
      },
      {
        h2: 'Four rows for the purchase order',
        html: `<p>What travels between two companies is what somebody wrote down. Four items:</p>
<ul class="list-disc pl-6 space-y-2">
<li>Wavelength the beat length was measured at, plus the operating wavelength row for that window.</li>
<li>Beat length as an upper bound if the design depends on it, not a window with no typical value.</li>
<li>Crosstalk with the length it was measured over, or h per metre.</li>
<li>Attenuation at your window, plus cladding and coating: the PM sheet says 125 and 245 &#181;m, the coil table says PM 1310_80/135. Ask which drawing applies.</li>
</ul>
<p>The <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices range</a> lists the coils and both Panda grades. Send the coil length, the loop loss budget and the wavelength the rest of the optics runs at.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I use the 1310 nm PM fiber at 1550 nm?',
        a: 'Optically, yes. Cutoff is 1100 to 1290 nm, so the fiber is single-mode at 1550. What is not specified there is the beat length, which grows about 18%, and the coupling rate, which rises about 1.4 times. Attenuation at 1550 is unquoted as well. Ask for the row at the wavelength you will run.',
      },
      {
        q: 'Is a shorter beat length always better?',
        a: 'For crosstalk it is, because coupling falls with the square of the birefringence. But the number that decides a coil is the worst few millimetres, and a window with no typical value hides that. A tight upper bound is worth more than a tight nominal.',
      },
      {
        q: 'Does winding the coil change the beat length?',
        a: 'Very little. Bend-induced birefringence scales with the square of glass radius over bend radius, so at 23.5 mm it sits orders of magnitude below the fiber\'s own birefringence. The local geometry at a kink changes your result, not the coil diameter.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-PM', href: '/products/lkf-pm-coil-winding/', caption: 'Coil-winding Panda PM fiber, 135 um coating, beat length 2.5 to 4.0 mm' },
      { model: 'LKF-PM', href: '/products/lkf-pm-waveguide/', caption: 'Waveguide-grade Panda PM fiber, beat length 3.0 mm or less, polishable' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'fiber-coil-glue-selection',
    title: 'Fiber Coil Adhesive: UV Cure vs Epoxy, and Where Each One Fails',
    description:
      'Three adhesives, three jobs on one coil. What the cure energy can reach, what modulus times thermal strain does to the glass, and what none of the three sheets prints.',
    date: '2026-11-11',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'Three jobs, three materials, two questions',
        html: `<p>A <strong>fiber coil adhesive</strong> appears three times in one FOG build, and each place wants a different material. One fixes 3,386 wound turns in place. One sits under the pigtail as a buffer. One bonds the finished coil to a metal base. In this catalogue those are <a href="/products/lkf-uv500/" class="text-blue-700 underline">UV500</a>, <a href="/products/lkf-uv100/" class="text-blue-700 underline">UV100</a> and <a href="/products/lkf-h01/" class="text-blue-700 underline">H01</a>, and their three tables disagree on almost every row.</p>
<p>A coil holds 0.05 °/h in a 20 °C room, then misses its 0.3 °/h full-temperature row in a cold chamber. The winding record is clean, so the adhesive and its cure are what is left to suspect.</p>
<p>Can the cure energy reach the adhesive? What load does the cured material put on the glass when the assembly cools? Every section below is arithmetic on those two.</p>`,
      },
      {
        h2: 'Cure energy has to reach the adhesive',
        html: `<p>The UV100 table is unusually honest about this. Its curing row reads surface cure at 365 nm, 200 mW/cm², 10 s or less, with time and intensity adjustable. Surface cure is what a lamp does to a wound pack. A 500 m winding in a 39/55/8.5 mm bore is 59 layers of 135 µm fiber, and light from the outside crosses a coating boundary at every layer.</p>
<p>Put a light-cured adhesive inside that pack and it sets where the lamp can see it. Layer 30 never sees a photon, whatever the label says. H01 takes the other route: two parts at 10:1 by weight, 80 °C for more than 2 h. Heat crosses 8 mm of wound silica in about 74 s, so an oven reaches the interior a lamp cannot.</p>
<p>That is the first rule, and it is geometry, not chemistry. Light-cure the outside if the light can land there. Heat the inside, or apply the adhesive during the wind and let it travel in with the fiber.</p>`,
      },
      {
        h2: '387 MPa, 1 MPa, and what reaches the glass',
        html: `<p>The numbers that matter are moduli, and the three sheets state them with different confidence. UV500 gives 387 MPa and 19% elongation. UV100 gives 1 MPa or less. H01 gives 53 MPa tensile and Shore D 96.1, a hardness rather than a modulus.</p>
<p>Turn a temperature swing into a load. Aluminium at 23 ppm/K against silica at 0.55 leaves 22.45 ppm/K, and 120 K of cooling gives 2,694 ppm of differential strain. Multiply by the modulus of whatever carries it:</p>
<p>silica, rigidly constrained: 72 GPa × 2,694 ppm = 194 MPa<br>
UV500: 387 MPa × 2,694 ppm = 1.04 MPa<br>
UV100: 1 MPa × 2,694 ppm = 2.7 kPa</p>
<p>194 MPa is 28% of the 689 MPa proof test printed on the PM fiber sheet. No coil is bonded rigidly. That is what the adhesive is for: a compliant member between a 194 MPa problem and the glass. UV500 divides the transfer 186 times. UV100 divides it another 387 times, which is why it belongs under a single pigtail and not inside a pack that has to hold its shape.</p>`,
      },
      {
        h2: 'Cure temperature is the zero-stress temperature',
        html: `<p>An adhesive sets at a temperature, and that becomes the point where the assembly is strain-free. Below it, every kelvin adds strain. H01 cures at 80 °C, so the coil and its base are stress-free at 80 °C and 120 K away from it at -40 °C.</p>
<p>Across a 3 mm bond width, 2,694 ppm is 8.1 µm of relative movement between metal and glass. In a 50 µm glue line that is 16% shear strain. H01 states 53 MPa tensile and Shore D 96.1 but no elongation at -40 °C, so 16% is a figure you cannot check against anything on the sheet. Ask for it in writing.</p>
<p>Pot life sets the other half. H01 is workable for 5 h or less, and a 3,386 turn wind at 20 r/min takes 169 min, so a batch mixed at the start is near its end when the coil is ready. UV500 quotes over 48 h, which describes a different process: the adhesive is on the fiber long before the coil is finished.</p>
<p>One more cost. Over the 60 K to cure temperature, an aluminium fixture grows 1,380 ppm while the coil grows 33, and the difference lands on whatever holds the two together.</p>`,
      },
      {
        h2: 'The three tables side by side',
        html: `<p>Read across the row, not down a column. The decision sits in the last two.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Product</th>
      <th class="py-2 pr-4 font-semibold">Where it sits</th>
      <th class="py-2 pr-4 font-semibold">Stiffness</th>
      <th class="py-2 pr-4 font-semibold">Viscosity, mPa·s</th>
      <th class="py-2 pr-4 font-semibold">Cure</th>
      <th class="py-2 pr-4 font-semibold">Wrong choice for</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">UV500</td><td class="py-2 pr-4">Inside the pack</td><td class="py-2 pr-4">387 MPa, 19% elongation</td><td class="py-2 pr-4">6,747</td><td class="py-2 pr-4">not on the sheet</td><td class="py-2 pr-4">a pigtail buffer</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">UV100</td><td class="py-2 pr-4">Under the pigtail</td><td class="py-2 pr-4">1 MPa or less</td><td class="py-2 pr-4">2,000-3,000</td><td class="py-2 pr-4">UV 10 s, 365 nm</td><td class="py-2 pr-4">the inside of a pack</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">H01</td><td class="py-2 pr-4">Coil to metal</td><td class="py-2 pr-4">53 MPa tensile, Shore D 96.1</td><td class="py-2 pr-4">3,899</td><td class="py-2 pr-4">80 °C, over 2 h</td><td class="py-2 pr-4">stress relief</td></tr>
  </tbody>
</table>
<p>One cell is empty on purpose. UV500 carries UV in its name and no cure row in its table, so the dose is a question for the supplier. UV100 gives wavelength, irradiance and time. H01 gives ratio, temperature and hold.</p>
<p>Viscosity explains the rest. 6,747 mPa·s holds UV500 in place across a working window of days. 2,000 to 3,000 lets UV100 wet one fiber. 3,899 lets H01 wick into a thin bond line.</p>`,
      },
      {
        h2: 'Five questions that survive a supplier change',
        html: `<p>What travels between sites is what somebody wrote down. Five items:</p>
<ul class="list-disc pl-6 space-y-2">
<li>Cure energy as dose, or as temperature and time. A product name is not a schedule.</li>
<li>Elongation at -40 °C, not at 25 °C. Shear strain is what fails a bond line first.</li>
<li>Zero-stress temperature, meaning the temperature at which the adhesive set.</li>
<li>Bond width and glue line thickness, since strain is movement divided by thickness.</li>
<li>Whether the bias figure you accept was measured before or after potting.</li>
</ul>
<p>The <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices and equipment range</a> lists the coils, the winding machines and all three adhesives. Send the coil drawing with the bond geometry and the cure you plan to run.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I pot a whole coil with a UV-cured adhesive?',
        a: 'Only the part the lamp can see. UV100 is specified as a surface cure, and a 500 m pack is 59 layers deep. If the interior has to be fixed, the energy must arrive as heat, which is why H01 is a two-part epoxy held at 80 °C, or the adhesive must go on during the wind so each layer is exposed as it is laid.',
      },
      {
        q: 'Is a higher strength adhesive better for coil reliability?',
        a: 'Strength is a pull test number and it does not describe the service load. What the glass feels is modulus times differential strain. Silica constrained against aluminium over 120 K would carry 194 MPa, 28% of its proof stress. The adhesive is the soft member by design. Higher tensile strength with lower elongation makes that job harder.',
      },
      {
        q: 'Why does a coil pass at room temperature and drift when cold?',
        a: 'Because acceptance runs near the temperature where the adhesive set. An 80 °C cure puts the strain-free point 120 K above a -40 °C chamber, and every kelvin below the cure adds load. A room-temperature UV cure puts the zero near 20 °C, which is why a coil can pass incoming test and still move in the cold.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-UV500', href: '/products/lkf-uv500/', caption: 'Winding adhesive, 387 MPa modulus, over 48 h working time' },
      { model: 'LKF-UV100', href: '/products/lkf-uv100/', caption: 'Pigtail buffer adhesive, 1 MPa modulus, UV cure in 10 s' },
      { model: 'LKF-H01', href: '/products/lkf-h01/', caption: 'Two-part epoxy for coil to metal bonding, 80 °C cure' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'fiber-coil-bobbin-material',
    title: 'Bobbin Material for FOG Coils: Thermal Expansion vs Mass',
    description:
      'A bobbin sets the bore the coil is wound against, carries heat from the housing into the pack, and holds the turns in shape. Only the second job reaches the bias, and thermal diffusivity decides it. Four materials on one table, and four lines for the drawing.',
    date: '2026-11-10',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'The field the winding machine asks for',
        html: `<p>A <strong>FOG coil bobbin</strong> does three jobs: it sets the bore the fiber is wound against, it carries heat from the housing into the pack, and it holds the turns in shape. Bobbin material is usually argued on the first, because thermal expansion is the number on the drawing. That number lands in the scale factor, where a calibration table removes it. The job that reaches the bias is the second, and what decides it is thermal diffusivity, not expansion.</p>
<p>A <a href="/products/lkf-rh16/" class="text-blue-700 underline">LKF-RH16</a> will not start until someone enters the bobbin diameter and width. Both sit in the programmable list beside fiber diameter and tension. One turn on the first layer of a 39 mm bore is 122.5 mm, and on a 40 mm bore 125.7 mm. A 500 m coil runs about 3,386 turns, so a 1 mm bore error puts the length count out by 10.6 m. Before any thermal argument, the bobbin is a metrology part, and its bore tolerance outranks the alloy.</p>`,
      },
      {
        h2: 'Where the expansion actually lands',
        html: `<p>Sagnac phase scales with loop area: fiber length times coil diameter. Heat the assembly and both grow, so the product grows at twice the expansion coefficient:</p>
<p>d(L·D) / (L·D) = 2 α dT</p>
<p>Aluminium at 23 ppm/K across 100 K, from -40 to +60 °C, gives 4,600 ppm. That number does not appear in the bias column. It appears in the scale factor, measured at each temperature and written into a compensation table.</p>
<p>The <a href="/products/lkf-fs80/" class="text-blue-700 underline">LKF-FS80</a> prints what is left: full-temperature scale factor repeatability ≤150 ppm in grade A and ≤100 ppm in grade B, over -40 to +60 °C. If that were the raw swing, no aluminium bobbin could pass; it would need an expansion under 0.75 ppm/K. As repeatability, it says a second pass through a temperature lands within 150 ppm of the first, which measures whether bobbin and adhesive return to the same state, not how far they moved.</p>`,
      },
      {
        h2: 'The number that reaches the bias',
        html: `<p>A uniform temperature change, however large, cancels in a symmetric winding: the Shupe weight is antisymmetric about the coil midpoint and integrates to zero. A gradient does not cancel, and a gradient is what a bobbin makes when its temperature moves faster than the coil behind it.</p>
<p>The speed of that equalisation is thermal diffusivity, k divided by density times specific heat. It is not the expansion coefficient. Invar has almost no expansion and conducts heat badly.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Material</th>
      <th class="py-2 pr-4 font-semibold">CTE, ppm/K</th>
      <th class="py-2 pr-4 font-semibold">Diffusivity, mm²/s</th>
      <th class="py-2 pr-4 font-semibold">Density, g/cm³</th>
      <th class="py-2 pr-4 font-semibold">SF swing, ppm</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Aluminium 6061</td><td class="py-2 pr-4">23</td><td class="py-2 pr-4">69</td><td class="py-2 pr-4">2.70</td><td class="py-2 pr-4">4,600</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Titanium, CP</td><td class="py-2 pr-4">8.6</td><td class="py-2 pr-4">9.2</td><td class="py-2 pr-4">4.51</td><td class="py-2 pr-4">1,720</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Invar 36</td><td class="py-2 pr-4">1.5</td><td class="py-2 pr-4">2.5</td><td class="py-2 pr-4">8.05</td><td class="py-2 pr-4">300</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Fused silica</td><td class="py-2 pr-4">0.55</td><td class="py-2 pr-4">0.86</td><td class="py-2 pr-4">2.20</td><td class="py-2 pr-4">110</td></tr>
  </tbody>
</table>
<p>A 3 mm aluminium wall takes 0.13 s to reach a new surface temperature. Heat needs 74 s to cross 8 mm of wound silica, 570 times slower. Every step the housing makes reaches the coil wall at once and the core a minute later.</p>
<p>An unheated cabinet on a mast, a clear morning, the sunlit face up 25 K in half an hour. For the first minute and a quarter the coil inner wall runs 25 K ahead of its core, and the loop integrates a term that has nothing to do with how well the fiber was wound.</p>`,
      },
      {
        h2: 'Mass buys time, not accuracy',
        html: `<p>A 5 cm³ bobbin, about what a 39 mm bore coil needs, weighs 13.5 g in aluminium and holds 12 J/K. In titanium it weighs 22.5 g and holds the same 12 J/K, because specific heat drops by nearly what density gains. Invar holds 21 J/K. The 500 m coil and its adhesive sit near 16 J/K.</p>
<p>So changing alloy barely moves total heat capacity, because the bobbin is not the dominant mass. And a heavier bobbin does not raise accuracy: it turns a step into a ramp, and a steady ramp carries no first-order Shupe error. Mass buys the ramp. The mechanism is time, not precision.</p>
<p>The settling figure is often read as thermal. It is not. Under 10 s on the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> and the FS80 is the time for source and loop to settle. Heat needs 74 s to cross the coil, so an instrument can output valid rates while its core is still moving.</p>`,
      },
      {
        h2: 'Four materials, one decision',
        html: `<p>Aluminium is the default, and not because its expansion is low. 69 mm²/s keeps the gradient short, it holds a bore tolerance, and adhesives are qualified on it. The 4,600 ppm goes into a calibration table, a solved problem one level up.</p>
<p>Titanium cuts the swing 2.7 times and stretches the gradient 7.5 times. Unless the ambient is stable and the gradient comes from elsewhere, that trade loses. Invar is worse: 300 ppm, and a gradient lasting 27 times longer. Correct only when the housing is already isothermal.</p>
<p>Fused silica matches the fiber at 0.55 ppm/K and conducts almost nothing. It belongs where expansion has to be matched, not where temperature moves.</p>
<p>One sentence: you are not buying a low expansion coefficient, you are buying a short gradient.</p>`,
      },
      {
        h2: 'Four lines for the bobbin drawing',
        html: `<p>The alloy name travels badly between suppliers. Four lines carry the intent:</p>
<ul class="list-disc pl-6 space-y-2">
<li>Alloy and temper, not the word aluminium. 6061-T6 and 7075-T6 differ in how much the bore moves after stress relief.</li>
<li>Bore diameter with roundness and concentricity. The bore is the length standard for the run.</li>
<li>Wall, flange thickness and anodising. The first two set the 12 J/K; the third changes the bond and the local expansion at the interface.</li>
<li>Thermal acceptance: -40 to +70 °C, a stated cycle count, then full-temperature bias and scale factor repeatability after the last cycle. Both rows exist on the FS80 table and neither follows from a CTE value.</li>
</ul>
<p>The <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices and equipment range</a> covers machines, coils and coil adhesives. Send the bore and width, and we will tell you what the pack weighs and what 100 K does to the scale factor.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can a titanium bobbin reduce bias drift?',
        a: 'It cuts the scale factor swing 2.7 times and extends the life of a thermal gradient inside the coil 7.5 times. The first number is compensated at instrument level. The second one is not, because it acts on bias. Unless the ambient is held constant and the gradient comes from a local heat source, titanium makes the harder number worse in order to improve the easier one.',
      },
      {
        q: 'Does a heavier bobbin improve bias stability?',
        a: 'It changes the shape of the disturbance, not the error per kelvin. A heavy bobbin turns a step into a ramp, and a steady ramp cancels in a symmetric winding, so the answer is yes for a step. For a slow ambient change it is no: the gradient forms anyway and simply takes longer to clear.',
      },
      {
        q: 'Why does the winding machine need the bobbin diameter?',
        a: 'Because one turn is pi times the diameter and the machine counts turns to report length. On a 39 mm bore a turn is 122.5 mm, on a 40 mm bore it is 125.7 mm. Over 3,386 turns that is 10.6 m. The same field also sets the layer count, so a wrong value shows up twice.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-RH16', href: '/products/lkf-rh16/', caption: 'Fiber coil winding machine, programmable bobbin diameter and width' },
      { model: 'LKF-FS80', href: '/products/lkf-fs80/', caption: 'Single-axis FOG, 0.01 °/h bias stability, 380 g' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'fiber-coil-winding-tension-control',
    title: 'Winding Tension Control in FOG Coils: What the Datasheet Does Not Say',
    description:
      'A tension spec is a force measured at one point on one machine, while the coil keeps a stress. What the same gram does to 80 µm and 125 µm cladding, where the sensor sits, and four lines to put on the coil drawing instead.',
    date: '2026-11-09',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'The setpoint and the question it cannot answer',
        html: `<p>An operator types 15 into the tension field of an <a href="/products/lkf-rh16a/" class="text-blue-700 underline">LKF-RH16A</a> and the display holds 15.0 g for a whole 500 m run. The machine sheet says 3-50 g, ±0.5 g at 20 r/min, fiber Φ0.1 to Φ0.5 mm. All true, and none of it answers the only question the coil has: what stress is in the glass, and is it the same in the first turn as in the last. <strong>Coil winding tension</strong> is quoted as a force because force is what a machine can control. A coil stores a strain, and the two are joined by the cross-section of the fiber on the spool.</p>
<p>The bill arrives later. Grade C of the LKF-FS60 holds 0.05 °/h at a 10 s average and 0.3 °/h across temperature. Same instrument, six times apart. Tension uniformity sits somewhere in that gap, and no machine datasheet says whether it is the reason.</p>`,
      },
      {
        h2: 'A gram is a force, a coil remembers a stress',
        html: `<p>Axial stress in the glass is tension over cladding area:</p>
<p>σ = 4T / (πd²)</p>
<p>The FC60-class coil drawing names PM 1310_80/135 fiber, an 80 µm cladding under a 135 µm coating. Quarter the area and the same gram becomes 2.44 times the stress.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Tension</th>
      <th class="py-2 pr-4 font-semibold">Stress, 80 µm</th>
      <th class="py-2 pr-4 font-semibold">Stress, 125 µm</th>
      <th class="py-2 pr-4 font-semibold">Strain, 80 µm</th>
      <th class="py-2 pr-4 font-semibold">Stretch over 500 m</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">3 g</td><td class="py-2 pr-4">5.9 MPa</td><td class="py-2 pr-4">2.4 MPa</td><td class="py-2 pr-4">81 µε</td><td class="py-2 pr-4">41 mm</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">5 g</td><td class="py-2 pr-4">9.8 MPa</td><td class="py-2 pr-4">4.0 MPa</td><td class="py-2 pr-4">136 µε</td><td class="py-2 pr-4">68 mm</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">15 g</td><td class="py-2 pr-4">29.3 MPa</td><td class="py-2 pr-4">12.0 MPa</td><td class="py-2 pr-4">407 µε</td><td class="py-2 pr-4">203 mm</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">50 g</td><td class="py-2 pr-4">97.6 MPa</td><td class="py-2 pr-4">40.0 MPa</td><td class="py-2 pr-4">1,355 µε</td><td class="py-2 pr-4">678 mm</td></tr>
  </tbody>
</table>
<p>Strain is stress over 72 GPa, the modulus of silica. The ceiling is on the fiber sheet: a 100 kpsi proof test, 689 MPa. At 3 g the 80 µm fiber runs under one percent of that; at 50 g, 14 percent. Both are legal settings on the same machine, and they are not the same process.</p>`,
      },
      {
        h2: 'What the coil keeps after the tension comes off',
        html: `<p>At 15 g the strain is 407 µε, so 500 m of fiber is 203 mm longer than its free length. Over 3,386 turns at 148 mm each, every turn holds 60 µm of stretch, just under half a fiber diameter. Release the load before bonding and that 60 µm per turn has to go somewhere: layers settle, turns ride up, and the pattern stops holding what it was built to hold.</p>
<p>That is the adhesive's job, and its numbers read oddly until you see it. <a href="/products/lkf-uv500/" class="text-blue-700 underline">UV500</a> cures to a modulus of 387 MPa, 186 times softer than silica, so it fixes position without adding axial load. Elongation is 19 percent against the 0.14 percent the fiber carries, a margin of 140 times. Working time over 48 hours lets a long wind be inspected and potted in one cycle.</p>
<p>Tension also loads the coil inward. Roughly, bore pressure is σ·t/r: an 8 mm wall at a 47 mm mean radius puts about 5 MPa on the innermost layer at 15 g, with 59 layers above adding to it. In PM fiber that pressure adds to the stress rods.</p>`,
      },
      {
        h2: 'The sensor is not at the coil',
        html: `<p>Every tension figure in a manual belongs to a sensor at one point on the path. Between that sensor and the coil sit guides, and a coated fiber dragged over one under load behaves like a belt on a capstan:</p>
<p>T<sub>out</sub> = T<sub>in</sub> · e<sup>μθ</sup></p>
<p>A quarter turn of wrap multiplies by 1.17, 1.37 or 1.60 at friction coefficients of 0.1, 0.2 and 0.3; a half turn gives 1.37, 1.87 and 2.57. That is not a defect, it is the geometry of bending a fiber around a radius. It is also why two machines quoting ±0.5 g can build coils that do not match: the number is honest where it is measured, and the coil is elsewhere on the frame.</p>
<p>So ask where the sensor sits, how many guides stand between it and the traverse, and what total wrap angle they add up to. If that differs from the machine the recipe was qualified on, the recipe does not transfer, whatever the accuracy row says.</p>`,
      },
      {
        h2: 'Reversal, and the layer count nobody quotes',
        html: `<p>The FC60 pack is 8 mm of wall at 135 µm fiber: 59 layers of 63 turns, 3,386 turns in all. At the 20 r/min where accuracy is quoted a layer takes 3.15 minutes. Each of those 59 boundaries is a reversal, where the traverse stops and starts back while the spindle keeps turning.</p>
<p>There is no row for that moment. ±0.5 g describes the loop in steady state, and a reversal is the one part of the cycle where the demand is not steady. What it leaves is a run of turns at every layer edge carrying a different strain from the middle of the layer, and edges are where the fiber bears on the layer below instead of on its neighbour.</p>
<p>Two machines in the same catalogue bracket it. The <a href="/products/lkf-rh16/" class="text-blue-700 underline">LKF-RH16</a> floor is 5 g at up to 50 r/min; the RH16A goes to 3 g at 80 r/min. The lower floor exists for thin fiber, where 3 g is already 5.9 MPa on the glass.</p>`,
      },
      {
        h2: 'Four lines for the coil drawing',
        html: `<p>The setpoint alone does not survive a change of machine, supplier or fiber. Four lines carry it:</p>
<ul class="list-disc pl-6 space-y-2">
<li>Cladding diameter beside the tension, so the stress is recoverable. "15 g on 80 µm" travels between sites. "15 g" does not.</li>
<li>A lower value for the reversal, if the loop cannot hold the setpoint through a stop.</li>
<li>Sensor position and total wrap angle between sensor and traverse.</li>
<li>Bonded state: adhesive, cure schedule, and whether the coil was measured before or after potting.</li>
</ul>
<p>The <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices and equipment range</a> covers the machines, the adhesives and the coils built with them. Send the fiber type with the tension you run and we will tell you what stress that is.</p>`,
      },
    ],
    faq: [
      {
        q: 'Does more tension give a tighter coil?',
        a: 'No. After cure, tightness is a property of the bond, not of the stretch. A higher setpoint raises axial stress, raises the radial load on the inner layers, and gives the coating more to creep under, but the coil holds its shape because the adhesive fixed it, not because the fiber is still pulled. A coil that goes loose points at the cure and the potting before it points at the tension.',
      },
      {
        q: 'Can one tension recipe cover 245 µm and 135 µm coated fiber?',
        a: 'Only if the cladding diameter is the same. Coating thickness does not change the glass area, but it changes contact pressure and how much load the coating takes before the glass does. Move from a 125 µm to an 80 µm cladding and the same gram is 2.44 times the stress. Write the recipe in megapascals, or write it in grams with the cladding diameter beside it.',
      },
      {
        q: 'How do I check the tension once the coil is wound?',
        a: 'You cannot read it back. Tension is a process variable that leaves no gauge on the part. Check the consequence: full-temperature bias repeatability at a stated ramp rate, extinction ratio after cure, and insertion loss against the pre-pot measurement. A coil that lost its strain state in the cure shows up in the first two.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-RH16', href: '/products/lkf-rh16/', caption: 'Fiber coil winding machine, 5-50 g tension, 0-50 r/min' },
      { model: 'LKF-UV500', href: '/products/lkf-uv500/', caption: 'Winding adhesive, 387 MPa modulus, over 48 h working time' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'fiber-coil-length-vs-bias',
    title: 'Coil Length vs Bias Performance: Where Extra Fiber Stops Helping',
    description:
      'Sagnac sensitivity goes as mean radius times fiber length, so a longer coil buys less than the meter count suggests. What the product explains on a production range, what it leaves to the rest of the instrument, and the term that grows with the fiber.',
    date: '2026-11-08',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'The request that starts this',
        html: `<p>The request sounds routine: the housing has room for a 98 mm coil, so fit it and take the bias from 0.05 to 0.010 °/h. It does not follow, and the reason is arithmetic. <strong>FOG coil length</strong> is one factor of two in the sensitivity equation. Mean radius is the other, and the two carry different bills. This page works the trade on a production coil range: what the product of the two explains, what it leaves to the rest of the instrument, and the one term that grows while the signal grows.</p>`,
      },
      {
        h2: 'Sensitivity is a product, not a length',
        html: `<p>For a coil of mean radius R and fiber length L, the Sagnac phase shift is</p>
<p>Δφ = (4πRL/λc) · Ω</p>
<p>Length enters once and radius enters once, multiplied. The turn count is already fixed by the other two, so more turns on a smaller former buy nothing. Rewind the same 500 m onto a 45 mm mean radius instead of 47 and the signal drops 4 percent while the wound volume drops 8 percent. Trading one factor for the other at constant product gains you nothing but a smaller box.</p>
<p>Three production coils, mean radius taken as (ID + OD)/2:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Coil</th>
      <th class="py-2 pr-4 font-semibold">Mean radius</th>
      <th class="py-2 pr-4 font-semibold">Length</th>
      <th class="py-2 pr-4 font-semibold">Wavelength</th>
      <th class="py-2 pr-4 font-semibold">Insertion loss</th>
      <th class="py-2 pr-4 font-semibold">Target accuracy</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-FC60</td><td class="py-2 pr-4">47 mm</td><td class="py-2 pr-4">500 m</td><td class="py-2 pr-4">1310 nm</td><td class="py-2 pr-4">≤0.4 dB</td><td class="py-2 pr-4">0.1 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-FC98</td><td class="py-2 pr-4">84 mm</td><td class="py-2 pr-4">1,460 m</td><td class="py-2 pr-4">1550 nm</td><td class="py-2 pr-4">≤0.7 dB</td><td class="py-2 pr-4">0.015 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-FC120</td><td class="py-2 pr-4">103 mm</td><td class="py-2 pr-4">2,220 m</td><td class="py-2 pr-4">1550 nm</td><td class="py-2 pr-4">≤1.5 dB</td><td class="py-2 pr-4">0.003 °/h</td></tr>
  </tbody>
</table>
<p>Two complete gyros sit on the first two coils. Grade C of the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> is 0.05 °/h; grade C of the <a href="/products/lkf-fs98h/" class="text-blue-700 underline">LKF-FS98H</a> with its 98 mm housing is 0.010 °/h. Five times. Radius times length between the coils is (84/47) × (1,460/500) = 5.2. Geometry closes the gap with nothing left over. Angle random walk tracks it: 0.005 against 0.001 °/√h, also five times.</p>`,
      },
      {
        h2: 'Where the last three times come from',
        html: `<p>The FC120 row breaks the accounting, which is why it earns a paragraph. Target accuracy 0.003 °/h against 0.1 °/h is 33 times. Radius times length is (103/47) × (2,220/500) = 9.7. Geometry explains 9.7 of the 33. The remaining 3.4 has to come from something that is not fiber: source power, detector noise, the winding, and a calibration with more signal to work against.</p>
<p>That is the answer to the question in the title. Extra fiber stops helping when the rest of the instrument becomes the limit, and on this range it has become the limit by 2,220 m. If you hold a 500 m coil and expect 2,000 m to deliver 0.003 °/h, the fiber is not what stands in the way.</p>`,
      },
      {
        h2: 'The loss bill is smaller than the worry',
        html: `<p>Insertion loss reads 0.4, 0.7 and 1.5 dB across the range. At the ends, 0.4 dB leaves 91 percent of the light and 1.5 dB leaves 71 percent, a ratio of 0.78. Angle random walk scales with the square root of optical power, so the long coil pays 1/√0.78 = 1.13 on noise, about 13 percent. Signal gained 4.4 times, noise cost 13 percent. Loss is not what stops this trade, and it is worth saying plainly because it is the bill people expect to be fatal.</p>`,
      },
      {
        h2: 'Volume, and a layer count that barely moves',
        html: `<p>The FS60 envelope is 60 × 60 × 30 mm, 108,000 mm³, at 150 g. The FS98H is 98 × 98 × 35 mm, 336,000 mm³, at 540 g. Three times the volume and 3.6 times the mass. That bill arrives at the airframe rather than at the optics, and it usually ends the conversation first.</p>
<p>The radial build is the quieter number. The FC60 packs 8 mm of wall, 39 to 55 mm, which at 135 μm fiber is 59 layers. The FC98 packs 9 mm and 67 layers; the FC120 packs 9.75 mm and 72 layers. Length rose 4.4 times while the layer count rose 22 percent, so nearly all the added fiber went into diameter.</p>
<p>That choice pays twice. Turns per layer are the height over 0.135 mm, giving 63, 89 and 100, and total turns 3,386, 5,533 and 6,844. A coil that stacked layers instead would need 4.4 times the turns of the FC60 for the same length, and winding time follows turns, not meters.</p>`,
      },
      {
        h2: 'The term that grows with the fiber',
        html: `<p>Against all of that sits the Shupe term:</p>
<p>Δφ = (2π/λ)(dn/dT + nα) · ∫ (dT/dt)(z) · (L - 2z) · (n/c) dz</p>
<p>Let the rate of temperature change vary linearly from one end of the fiber to the other, and the integral evaluates to L<sup>2</sup>/3 times the end-to-end rate. Phase error grows with length squared while signal grows with length, so the rate error it maps to grows as L/R. Add 2.92 times the length at fixed radius and the Shupe term grows 2.92 times. Grow the radius to 1.79 times alongside it and the term grows 1.63 times.</p>
<p>That ratio is why every step up in length on the range is matched by a step up in diameter. A coil lengthened on its own would measure better on a bench and drift worse in a thermal ramp.</p>`,
      },
      {
        h2: 'What to put on the drawing',
        html: `<p>Six lines cover a coil order: bore, outside diameter and height; length and fiber type; wavelength; insertion loss ceiling; target accuracy at a stated averaging time; pole count. A seventh, the ramp rate the coil will be accepted at, catches a winding problem that a soak test cannot see.</p>
<p>The <a href="/products/lkf-fc/" class="text-blue-700 underline">coil range</a> runs from 500 to 2,220 m at 1310 and 1550 nm. The <a href="/products/fog-gyroscopes/" class="text-blue-700 underline">fiber optic gyroscope range</a> takes the same coils to instrument level, where the last 3.4 times have to be found.</p>
<p>Send the drift budget and the housing envelope in the same email. The second decides how much of the first is reachable.</p>`,
      },
    ],
    faq: [
      {
        q: 'Does doubling the fiber length halve the bias?',
        a: 'Not at fixed radius. Signal grows with length, but the Shupe term grows with the square of it, so the equivalent rate error grows as L/R. Doubling the fiber on the same former makes a coil that is more sensitive and less stable at once. The fivefold improvement between the FS60 and the FS98H comes from length and diameter moving together.',
      },
      {
        q: 'Can I keep 500 m and shrink the coil to fit a smaller housing?',
        a: 'Yes, and the trade is usually worth taking. Sensitivity falls with mean radius while wound volume falls with its square, so a 10 percent smaller radius costs 10 percent of the signal and about 19 percent of the volume. The Shupe term goes the other way, since it scales as L/R, so check it against your ramp specification before you commit.',
      },
      {
        q: 'Why does my 500 m coil read 0.05 °/h when the coil is rated 0.1 °/h?',
        a: 'Because the accuracy row is what the coil supports, not what it guarantees. A 0.1 °/h row means the coil is good enough for an instrument targeting that number; the instrument still has to earn it with source power, a detector matched to the return level, and a full-temperature calibration. Coils that measure better than the row are ordinary. Coils that measure worse point at a winding or a splice.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, 0.05 °/h at grade C, 500 m coil' },
      { model: 'LKF-FS98H', href: '/products/lkf-fs98h/', caption: 'Single-axis FOG, 0.010 °/h at grade C, 1,460 m coil' },
      { model: 'LKF-FC', href: '/products/lkf-fc/', caption: 'PM fiber coils, 500 to 2,220 m, 16, 8 or 4-pole wound' },
    ],
    relatedCategory: { name: 'Fiber Optic Gyroscopes', href: '/products/fog-gyroscopes/' },
  },
  {
    slug: 'fiber-coil-symmetric-winding-shupe-effect',
    title: 'How Symmetric Winding Cancels the Shupe Effect in FOG Coils',
    description:
      'The Shupe effect responds to how unevenly the temperature rate is spread along the fiber, not to how fast the coil warms. What a winding pair cancels, where the cancellation ends, and the ramp test that separates a good coil from a bad mount.',
    date: '2026-11-07',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'The Shupe effect is an integral with a mirror in it',
        html: `<p>The two beams in a FOG never occupy the same piece of fiber at once. At a point z along the fiber the clockwise beam passes (L - 2z)n/c ahead of the other one: zero at the midpoint, plus or minus Ln/c at the ends. Multiply that offset by the local rate of temperature change and integrate, and you have the <strong>Shupe effect</strong>:</p>
<p>Δφ = (2π/λ)(dn/dT + nα) · ∫ (dT/dt)(z) · (L - 2z) · (n/c) dz</p>
<p>(L - 2z) is antisymmetric about the midpoint, so its integral over the whole fiber is exactly zero. A ramp that warms every point at the same rate produces no first-order error, whatever the winding. Only a rate that varies from point to point does. The question is never how fast a <strong>fiber coil</strong> warms, but how unevenly. <strong>Symmetric winding</strong> answers that question and nothing else.</p>`,
      },
      {
        h2: 'A pair cancels because the weights are equal and opposite',
        html: `<p>The method is to lay fiber from +s and from -s of the midpoint next to each other in the pack. Two turns side by side sit at the same radius, so a thermal wave from the rim reaches both at once, at the same rate. Their kernel weights are +2s and -2s. Equal rate, opposite weight, sum zero.</p>
<p>That is the whole mechanism, and it explains the pole count without turning it into a grade. The coil range puts all three options on one line: wound by 16-pole, 8-pole or 4-pole symmetric methods. More folds place the two halves of a pair closer together, so the thermal distance each pair bridges gets shorter. The pattern does not make the coil isothermal; it makes the error cancel where a pair exists. A wound body has a boundary, and that is where pairs run out.</p>`,
      },
      {
        h2: 'Heat moves slower than the housing',
        html: `<p>Silica carries heat at about 0.9 mm<sup>2</sup>/s. Across the 8.5 mm radial build of the LKF-FC60 that is (8.5)<sup>2</sup> / 0.9, roughly 80 seconds. Across the 55 mm outside diameter it is (27.5)<sup>2</sup> / 0.9, about 840 seconds, or 14 minutes. Both are r<sup>2</sup>/D estimates; adhesive and layer gaps on a real pack make them worse.</p>
<p>So the housing warms first and the core trails. Hold a 1 K/min ramp long enough and the core sits about 14 K behind the rim, as large as the whole ambient swing. In a steady ramp every layer ends up ramping at the same rate at a different temperature, so the rate gradient decays. The error lives in the first minutes of a transient, and in shocks.</p>
<p>A mapping pod on a light aircraft shows the size of it: wheels up at 06:40 from a +10 °C apron, climbing 6,000 ft at 500 ft/min. Twelve minutes; at 2 K per 1,000 ft the outside air is near -2 °C. The housing follows within a minute, and the coil core is still climbing when the camera flies its first line.</p>`,
      },
      {
        h2: 'Where the cancellation runs out',
        html: `<p>Two things the pattern cannot reach: a field with no symmetry about the midpoint, and the ends. The kernel weight is zero at the midpoint and L at the ends, so the fiber nearest the pigtails carries the largest lever arm. Pairing works inside the wound body; the leads leave from one place, and their route is the residual term.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Temperature field</th>
      <th class="py-2 pr-4 font-semibold">What the pattern does</th>
      <th class="py-2 pr-4 font-semibold">What is left</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Radial gradient</td><td class="py-2 pr-4">Pair members at equal radius</td><td class="py-2 pr-4">Pair-to-pair mismatch in tension</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">One side warm (amplifier, sunlit wall)</td><td class="py-2 pr-4">Quarter and eighth points halve the lever</td><td class="py-2 pr-4">Not cancelled, only reduced</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Ends and pigtails</td><td class="py-2 pr-4">Nothing; the weight is largest there</td><td class="py-2 pr-4">Lead routing, which no fold reaches</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Fold off the half length</td><td class="py-2 pr-4">Shifts the kernel, ends stop balancing</td><td class="py-2 pr-4">Sensitive to a uniform ramp again</td></tr>
  </tbody>
</table>
<p>The last row is the one to check on a drawing: if the half length does not fall on the fold, the halves are unequal and the cancellation carries a bias.</p>`,
      },
      {
        h2: 'What the winding machine contributes',
        html: `<p>The machine contributes placement, and nothing else. On the <a href="/products/lkf-rh16a/" class="text-blue-700 underline">LKF-RH16A</a> the traverse covers 200 mm while the coil builds are 8.5, 12 and 13.5 mm wide, so stroke is not the constraint. Tension runs 3 to 50 g and holds ±0.5 g at 20 r/min; both turns of a pair have to land at the same stress, not just the same setpoint. Spindle direction, traverse direction, speed and tension are programmable, and a fold schedule is those four changing in sequence.</p>`,
      },
      {
        h2: 'A soak test cannot see a bad wind',
        html: `<p>Put the unit in a chamber, hold it at -40 °C, then +70 °C, and plot bias against temperature. That measures the thermal model, not the winding: dT/dt is zero at every hold point, so nothing enters the integral. The test that reaches the winding is a ramp at a stated rate, in the mount the unit ships in.</p>
<p>The datasheet carries both rows, and the gap between them is what temperature adds. On the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> the full-temperature bias repeatability is 1, 0.5 and 0.3 °/h across grades A, B and C, against 0.20, 0.10 and 0.05 °/h for the 10 s bias stability row: five times wider at A and B, six at C. A winding or mount problem lands in the first row long before the second.</p>`,
      },
      {
        h2: 'Six lines on the coil drawing',
        html: `<p>An order that can be checked without a conversation needs the bore, outside diameter and height; the fiber length and type; the wavelength; the pole count; the tension setpoint and range; and the ramp rate the coil will be accepted at. Leave the last line off and acceptance collapses into a soak, which passes everything.</p>
<p>The <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices and equipment range</a> covers the coils, the winding machines and the curing hardware. Send the drawing and the drift budget, and the answer comes back as a pattern and a machine setting.</p>`,
      },
    ],
    faq: [
      {
        q: 'Does symmetric winding make a coil immune to temperature?',
        a: 'No. It cancels the part of the rate field that is symmetric about the midpoint, and it needs a pair behind every weight. A field with no symmetry axis, and the pigtail run, stay out of reach. The residual gets smaller; the term does not disappear.',
      },
      {
        q: 'Why does a unit pass the soak test and drift during a climb?',
        a: 'Because a soak holds temperature still, and the Shupe effect needs a rate. A chamber ramping at 1 K/min with the unit running, in its shipping mount, shows the same error the climb produces. Read it against the full-temperature row.',
      },
      {
        q: 'Can a 16-pole coil fix a bad mount?',
        a: 'Not usually. A mount that heats one foot or one wall produces a field with no symmetry about the coil axis, and extra folds halve the lever instead of removing it. Fix the mount first.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-RH16A', href: '/products/lkf-rh16a/', caption: 'Fiber coil winding machine, 200 mm traverse, programmable fold schedule' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, ≤0.05 °/h at grade C' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'fiber-coil-quadrupole-winding-pattern',
    title: 'Quadrupole, 8-Pole or 16-Pole: Choosing a Fiber Coil Winding Pattern',
    description:
      'A winding pattern decides which turns sit next to each other, and every extra fold is paid for in turnarounds. How the pole count maps onto one 500 m coil, why 2.45 microseconds sets the requirement, and what to put on the order.',
    date: '2026-11-06',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'A pole is a sector, not a grade',
        html: `<p>Choosing a <strong>fiber coil winding pattern</strong> comes down to one question: how finely does the fiber have to be folded before both halves of the light path see the same temperature? A <strong>quadrupole winding pattern</strong> folds the length into four sectors, an 8-pole into eight, a hexadecapole into sixteen. More folds buy symmetry. Each fold is paid for in turnarounds on the winding machine. The requirement follows the coil's transit time, not its price.</p>
<p>Mechanically, a pole is one sector of a layer, and the spindle reverses at every boundary. So the pole count is a statement about which turns touch, not a quality grade stamped on the can. The coil range prints all three options in one line: wound by 16-pole, 8-pole or 4-pole symmetric methods. On the <a href="/products/lkf-fc/" class="text-blue-700 underline">LKF-FC60</a>, 3,386 turns of PM 1310_80/135 fiber in a 39/55/8.5 mm ring, four sectors hold 847 turns each, eight hold 423, sixteen hold 212. Same fiber. Same spool. Different order of laying it down.</p>`,
      },
      {
        h2: '2.45 microseconds decides the requirement',
        html: `<p>The counter-propagating beams never pass a point together. At 1.47 refractive index the offset is nL/c: 2.45 µs on 500 m, 7.2 µs on 1,460 m, 10.9 µs on 2,220 m. Shupe error is what a temperature change inside that window leaves behind, because the two beams integrate different phase across the same glass.</p>
<p>This is why the requirement tracks length. Across the coil table the target accuracy goes 0.1, 0.015 and 0.003 °/h, a 33-fold tightening, while the time offset only grows 4.4 times. The long coils are where a fold pays, and they are the ones carrying the tight rows on the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a>: ≤0.05 °/h at 10 s, 1 sigma, with full-temperature repeatability ≤0.3 °/h. A 16-pole program on a 500 m coil bought against a 0.1 °/h row is machine time spent where the budget is not.</p>`,
      },
      {
        h2: 'What each fold cancels, and what it cannot',
        html: `<p>Heat rarely arrives evenly. In a sealed housing the rim warms first, through the wall and the flange, so the gradient is radial. Four-pole pairing puts both halves of the fiber at the same radius; they see the same radial history and the error cancels at first order. The common case is a north-seeking unit that spent the night at -20 °C in an unheated survey vehicle and is switched on at 08:00 with the cab heater running: the mounting flange reaches +20 °C inside ten minutes, the rim of a 55 mm coil follows within a minute or two, and the core is still cold.</p>
<p>An azimuthal gradient is a different problem: one side warm because an amplifier sits beside it. The half-length point is then on the far side of the ring and at a different temperature, and only the quarter and eighth points, brought forward by 8-pole and 16-pole, can answer a field that is not symmetric about the axis. What no pole count removes is the pigtail pair: two leads have to leave the coil somewhere, and their route stays the residual term.</p>
<p>Keep the timescales in view. At 0.9 mm²/s for silica, heat crosses one 135 µm coating in about 20 ms: (135 µm)² / 0.9 mm²/s. The beams are 2.45 µs apart. Nothing thermal equalises those two paths in time, so the pairing has to be geometric.</p>`,
      },
      {
        h2: 'The cost is turnarounds',
        html: `<p>Eight millimetres of radial space at 135 µm is 59 layers. At one reversal per sector boundary the FC60 build carries 236 direction changes for quadrupole, 472 for 8-pole and 944 for 16-pole. Each is a deceleration, a settle and a re-acceleration while the tension loop catches up, on a machine quoted at ±0.5 g at 20 r/min over a 5 to 50 g range.</p>
<p>Turn count alone sets the floor: 3,386 turns at 50 r/min is 67.7 minutes on the <a href="/products/lkf-rh16/" class="text-blue-700 underline">RH16</a>, or 42.3 minutes at 80 r/min on the RH16A. Add two seconds per turnaround and the three builds separate to 75.6, 83.4 and 99.2 minutes. The fiber bill is identical in all three.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Pattern</th>
      <th class="py-2 pr-4 font-semibold">Sectors per layer</th>
      <th class="py-2 pr-4 font-semibold">Turns per sector</th>
      <th class="py-2 pr-4 font-semibold">Reversals, 59 layers</th>
      <th class="py-2 pr-4 font-semibold">Build time, 50 r/min</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">4-pole (quadrupole)</td><td class="py-2 pr-4">4</td><td class="py-2 pr-4">847</td><td class="py-2 pr-4">236</td><td class="py-2 pr-4">75.6 min</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">8-pole</td><td class="py-2 pr-4">8</td><td class="py-2 pr-4">423</td><td class="py-2 pr-4">472</td><td class="py-2 pr-4">83.4 min</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">16-pole (hexadecapole)</td><td class="py-2 pr-4">16</td><td class="py-2 pr-4">212</td><td class="py-2 pr-4">944</td><td class="py-2 pr-4">99.2 min</td></tr>
  </tbody>
</table>
<p>The last column assumes two seconds per turnaround. Your spindle ramps will differ. The ratio between the rows will not.</p>`,
      },
      {
        h2: 'Matching the machine to the program',
        html: `<p>Two things decide whether a machine can run a pattern: build width and what the spindle can be told to do. The three coils need 8.5, 12 and 13.5 mm of it, inside the 0 to 60 mm stroke of the <a href="/products/lkf-rh04/" class="text-blue-700 underline">RH04</a> and the 200 mm of the two larger machines, so stroke is not the constraint.</p>
<p>Programmability is. Spindle direction, traverse direction, speed and tension are programmable parameters on the RH16 and RH16A; the RH04 holds a fixed 40 r/min. A reversal schedule is nothing more than those four parameters changing in sequence, so a machine that cannot vary speed is a machine that cannot ease into a turnaround. At 944 turnarounds, that gap shows up on every layer.</p>`,
      },
      {
        h2: 'What to put on the order',
        html: `<p>Four lines settle it: coil part number with its fiber length, winding pattern by pole count, tension setpoint and range, and the temperature test the coil will be judged by. Leave any open and the supplier picks the pattern, which tends to mean quadrupole because it is cheapest to run.</p>
<p>Then verify where it matters. Run the gyro through a ramp at a stated rate in the mount it will ship in, and read bias against the full-temperature row. A correctly wound coil in a bad mount reads the same as a wrong pattern, and only the ramp separates them. Send the coil drawing and the drift budget and we will come back with the pattern and the machine.</p>`,
      },
    ],
    faq: [
      {
        q: 'Does a 16-pole coil always drift less than a 4-pole one?',
        a: 'Only where the temperature field is not radially symmetric, or the coil is long enough that the transit offset is large. Under a pure radial gradient the four-pole pairing already puts both halves of the fiber at the same radius, and the extra folds buy little. Below the pattern sits everything it cannot reach: pigtails, mounting, and the drift of the optics and electronics around the coil.',
      },
      {
        q: 'Can I check the winding pattern after delivery?',
        a: 'Not by looking at the coil. Ask for the machine record: spindle direction by layer, traverse direction, turn count and layer count, all of which the RH16 and RH16A display and log. Then verify the purpose of the pattern with a bias-versus-temperature run at a stated ramp rate, in the mount the unit will ship in.',
      },
      {
        q: 'Does a finer pattern need a different winding machine?',
        a: 'No. The pattern lives in the program, and spindle direction, traverse direction, speed and tension are programmable on both 200 mm machines. What changes is time: a 16-pole build of the same 500 m coil carries four times the turnarounds of a quadrupole build, and every turnaround is a place where tension has to recover.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-RH16', href: '/products/lkf-rh16/', caption: 'Fiber coil winding machine, 0–50 r/min, programmable direction' },
      { model: 'LKF-RH04', href: '/products/lkf-rh04/', caption: 'Fiber coil winding machine, fixed 40 r/min, 0–60 mm traverse' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'vertical-integration-inertial-manufacturing',
    title: 'Vertical Integration in Inertial Sensor Manufacturing: What You Can Actually Check',
    description:
      'A FOG bias row is the residue of five parts, and only one of them is wound rather than bought. What the coil table, a winding machine counting spec and a 500 m length window can answer at a receiving bench, and the one thing vertical integration will not fix.',
    date: '2026-11-05',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'The question starts at a receiving bench',
        html: `<p>Vertical integration in inertial sensor manufacturing is usually argued as a story about factory floors. The version that survives contact with a receiving bench is narrower. Forty units into a 200 unit delivery, one <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> settles at 0.14 °/h against the 0.10 °/h row it was bought on. Two others from the same carton read 0.06. The box looks fine.</p>
<p>At that moment the buyer has two options: a replacement, or an explanation. Which one is available was decided years earlier, by who built which part. The rest of this page is the rows that decide it, and one thing vertical integration will not do.</p>`,
      },
      {
        h2: 'The bias row is the residue of five parts',
        html: `<p>Bias stability at ≤0.20, ≤0.10 and ≤0.05 °/h, 10 s, 1 sigma, three grades inside one 60 x 60 x 30 mm can of 150 g. The row does not say where the number came from. It is what remains after a light source's excess noise, a coupler's split, a modulator's drift, the coil's loss and the detector's responsivity have been closed around by the feedback loop.</p>
<p>Four of those five arrive with another company's datasheet attached. The coil does not. Every metre of it is wound under a tension that was set, at a rate that was set, and counted while the spindle turns. It is the only step in the chain where the maker of the gyro can change a tolerance instead of accepting one.</p>`,
      },
      {
        h2: 'The coil table already names the grade',
        html: `<p>Across the coil family the fiber length runs 500 m, 1,460 m and 2,220 m, insertion loss ≤0.4, ≤0.7 and ≤1.5 dB, and target gyro accuracy 0.1, 0.015 and 0.003 °/h. Length grows 4.4 times across that table. The accuracy column grows 33 times. The gap is diameter and loss, and both are settled on the winding machine.</p>
<p>Loss turns into noise. 0.4 dB leaves 91% of the light; 1.5 dB leaves 71%. With a shot-noise-limited detector, angle random walk moves as the inverse square root of optical power: the first coil gives up about 5% to loss, the last about 19%. The FS60 prints random walk at ≤0.02, ≤0.01 and ≤0.005 °/√h. A company that buys coils picks from what is on offer. A company that winds them picks the fiber.</p>`,
      },
      {
        h2: 'A tension tolerance needs its setpoint',
        html: `<p>The <a href="/products/lkf-rh16/" class="text-blue-700 underline">RH16</a> holds ±0.5 g over a 5 to 50 g range, quoted at 20 r/min. At the top of that range it is 1%. At the bottom it is 10%. The RH16A reaches down to 3 g for thin fiber, where the same ±0.5 g is 17%.</p>
<p>So the two machines do not carry the same tolerance even though they print the same number. 135 µm PM fiber wants the bottom of the band, and a machine that starts at 5 g cannot get there. Everything the coil does afterwards, from how the layers pack to the stress left in the silica, was fixed at that setting.</p>
<p>The mechanical envelope checks out as well: both machines take a 250 mm fixture and a 200 mm traverse, against 113 mm outside diameter on the largest catalog coil.</p>`,
      },
      {
        h2: '0.1 turn is 30 ppm',
        html: `<p>The <a href="/products/lkf-fc/" class="text-blue-700 underline">FC60</a> holds 500 m of fiber between a 39 mm bore and a 55 mm rim. At the 47 mm mean diameter one turn is 148 mm, so the coil carries about 3,386 turns.</p>
<p>The RH16 counts to 0.1 turn, which is 30 ppm of the length. The RH16A counts to 0.01 turn, 3 ppm. The FS60 prints scale factor repeatability at ≤100, ≤50 and ≤50 ppm, so the counting spec sits inside the gyro spec with margin, and the finer count is what protects the upper grades.</p>
<p>Now read the coil's own row again: 500 ±10 m. Ten metres in five hundred is 2%, or 20,000 ppm, two hundred times the scale factor row. No winder can hold that, and none has to. The length window is a purchasing tolerance. The performance figure is bought later, unit by unit, on a rate table. The coil's job is to be consistent enough that calibration stays a check rather than a repair.</p>`,
      },
      {
        h2: 'What a buyer can ask for',
        html: `<p>The difference between a bought coil and a wound one is not quality. It is which questions have an answer.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">At receiving inspection</th>
      <th class="py-2 pr-3">Coil bought in</th>
      <th class="py-2 pr-3">Coil wound in house</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-100">
      <td class="py-2 pr-3">Which lot is this coil from?</td>
      <td class="py-2 pr-3">A date code on a bag</td>
      <td class="py-2 pr-3">Turns, tension setpoint, layer count, direction, shift</td>
    </tr>
    <tr class="border-b border-gray-100">
      <td class="py-2 pr-3">Can the length sit in a tighter window?</td>
      <td class="py-2 pr-3">Only what the catalog offers</td>
      <td class="py-2 pr-3">0.1 turn, 30 ppm on a 500 m coil</td>
    </tr>
    <tr class="border-b border-gray-100">
      <td class="py-2 pr-3">Who owns the drawing when the can shrinks?</td>
      <td class="py-2 pr-3">Two drawings, two schedules</td>
      <td class="py-2 pr-3">One drawing</td>
    </tr>
    <tr>
      <td class="py-2 pr-3">What answers a return?</td>
      <td class="py-2 pr-3">A replacement, cause unknown</td>
      <td class="py-2 pr-3">The winding record, compared against the lot</td>
    </tr>
  </tbody>
</table>`,
      },
      {
        h2: 'What it does not buy',
        html: `<p>It does not lower the noise floor of a design. A loop built around a 0.2 °/h optical circuit stays at 0.2 °/h whoever wound the coil. Fiber, modulator and loop length decide that.</p>
<p>It does not remove calibration. Every unit still goes on a rate table and still has its scale factor written into it, and the hours are the same.</p>
<p>It is also not worth a premium at low volume. Thirty gyros that fit a catalog grade are cheaper bought, and the trace stops at an invoice nobody will read. The case for building the chain is a coil length, a can size or a temperature band the catalog does not carry, plus a return that has to be answered with a cause instead of a credit note.</p>
<p>If the coil falls outside the catalog, send the bore, the rim, the length, the wavelength and the working temperature, and the reply will carry the winding window and the tension band. Device list on the <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices and equipment page</a>.</p>`,
      },
    ],
    faq: [
      {
        q: 'Does vertical integration mean the company makes everything?',
        a: 'No. The preform, some of the optical chips and the detector die are normally bought, and a supplier claiming otherwise is worth checking. Ask for the list of steps actually in house. For a FOG that list is usually fiber drawing, coil winding, optical assembly, test and calibration, and the useful follow-up is which of those five can produce a record against a specific serial number.',
      },
      {
        q: 'We order thirty units a year. Does any of this apply to us?',
        a: 'Mostly no. At that volume the catalog grade is cheaper and the winding detail is invisible to you. What does apply is that the coil target accuracy has to match the bias row you sign. A 0.1 °/h coil cannot be built into a 0.02 °/h promise, and the mismatch shows up at the receiving bench, not in the quotation.',
      },
      {
        q: 'Can I get the winding data for the coils in my order?',
        a: 'Ask before you order, from any supplier including this one. The RH16 and RH16A display turns, tension, length, layer count and winding direction as the coil runs, so the data exists at the moment of winding. Whether it is archived against your serial number is a policy question, and a supplier who cannot answer it has answered something else.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-RH16', href: '/products/lkf-rh16/', caption: 'Coil winder, 5 to 50 g tension, ±0.5 g, 0.1 turn count' },
      { model: 'LKF-FC', href: '/products/lkf-fc/', caption: 'PM fiber coils, 500 to 2,220 m, 0.1 to 0.003 °/h target' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, ≤0.20 to 0.05 °/h, 150 g, 60 x 60 x 30 mm' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'mems-north-seeker-technology',
    title: 'How MEMS North Seekers Find True North Without GNSS',
    description:
      'A MEMS north seeker measures a rotation rate near 13 deg/h and cancels its own bias by reading twice in opposite orientations. How the secL in the accuracy row comes out of latitude, why a leveling error costs tan(L) degrees of heading, and what the 2 s start-up row does not include.',
    date: '2026-11-04',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'There is no sky above the instrument',
        html: `<p>At the bottom of a 420 m mine shaft, 30 m from the cage guides, a surveyor needs a true azimuth to start a 400 m crosscut. GNSS is 420 m of rock away. A magnetic compass reads whatever the steel around it decides. A MEMS north seeker answers without pointing at anything: it measures the horizontal component of Earth rotation, about 13 °/h at 30°, under a bias of the same order, then recovers north from two readings in opposite orientations.</p>
<p>The rest of this page is that arithmetic, and above 55° latitude the last two sections decide the purchase.</p>`,
      },
      {
        h2: 'The signal is 13 °/h and the bias is close behind',
        html: `<p>Earth turns once in 23.93 hours, 15.041 °/h. A horizontal gyro axis sees 15.041 x cos L of it. At 30° that is 13.0 °/h, or 0.0036 °/s.</p>
<p>That is the entire signal. The <a href="/products/lkf-msn300/" class="text-blue-700 underline">LKF-MSN300</a> quotes ≤0.1 °/h of bias stability at 10 s and ≤0.6 °/h at full temperature, 3 sigma: 0.8 and 4.6 per cent of it at 30°N.</p>
<p>Bias goes straight into heading. 0.1 °/h against 13.0 °/h is 0.0077 rad, 0.44°. Leave the 0.6 °/h in and the error is 2.6°. At 60° the signal is 7.52 °/h, so 0.1 °/h costs 0.76°.</p>`,
      },
      {
        h2: 'Two readings, and the bias drops out',
        html: `<p>Point the axis at an unknown azimuth A, read, turn the case 180°, read again. With b for bias the readings are Ω cos L sin A + b and minus Ω cos L sin A + b.</p>
<p>Subtract and b is gone: 2 Ω cos L sin A, so sin A = difference / (2 Ω cos L). At 30° the denominator is 26.0 °/h, twice what one reading gives.</p>
<p>What cancels is the constant part. What survives is how far the bias moved between readings, nearer the 10 s row than the full-temperature row, provided the case held its temperature. In a shaft with swinging ventilation air, it does not.</p>`,
      },
      {
        h2: 'Where sec L comes from',
        html: `<p>Sensitivity to a rate error is dA = dω / (Ω cos L). Nothing else in that expression depends on where you stand, so the error scales as 1 / cos L, which is sec L. That is all the notation means.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Latitude</th>
      <th class="py-2 pr-3">Horizontal rate</th>
      <th class="py-2 pr-3">sec L</th>
      <th class="py-2 pr-3">LKF-MSN302 at 0.5 secL</th>
      <th class="py-2 pr-3">LKF-MSN300 at 1 secL</th>
      <th class="py-2 pr-3">Heading error per 1° of tilt</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">0°</td>
      <td class="py-2 pr-3">15.04 °/h</td>
      <td class="py-2 pr-3">1.00</td>
      <td class="py-2 pr-3">0.50°</td>
      <td class="py-2 pr-3">1.00°</td>
      <td class="py-2 pr-3">0.00°</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">30°</td>
      <td class="py-2 pr-3">13.0 °/h</td>
      <td class="py-2 pr-3">1.15</td>
      <td class="py-2 pr-3">0.58°</td>
      <td class="py-2 pr-3">1.15°</td>
      <td class="py-2 pr-3">0.58°</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">45°</td>
      <td class="py-2 pr-3">10.6 °/h</td>
      <td class="py-2 pr-3">1.41</td>
      <td class="py-2 pr-3">0.71°</td>
      <td class="py-2 pr-3">1.41°</td>
      <td class="py-2 pr-3">1.00°</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">60°</td>
      <td class="py-2 pr-3">7.52 °/h</td>
      <td class="py-2 pr-3">2.00</td>
      <td class="py-2 pr-3">1.00°</td>
      <td class="py-2 pr-3">2.00°</td>
      <td class="py-2 pr-3">1.73°</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">70°</td>
      <td class="py-2 pr-3">5.14 °/h</td>
      <td class="py-2 pr-3">2.92</td>
      <td class="py-2 pr-3">1.46°</td>
      <td class="py-2 pr-3">2.92°</td>
      <td class="py-2 pr-3">2.75°</td>
    </tr>
  </tbody>
</table>
<p>Read the 60° row twice. The 300 is a 1° instrument at the equator and a 2.0° instrument in southern Norway, same hardware. At the mine, 400 m of crosscut turns 1.15° into 400 x tan(1.15) = 8.0 m and 2.0° into 14.0 m, against 4.0 and 7.0 m for the 302. Whether 8 m matters depends on what sits at the far end.</p>`,
      },
      {
        h2: 'One degree off level costs tan L degrees',
        html: `<p>A gyro senses only rotation along its axis. Tip it by θ off horizontal and the vertical component leaks in as Ω sin L sin θ. Against the horizontal term carrying the answer the ratio is tan L x θ.</p>
<p>One degree of leveling error is 0.58° of heading at 30°, 1.00° at 45°, 1.73° at 60°. North of 55° the leveling budget is the accuracy budget.</p>
<p>This is what the accelerometers do inside a north seeker. One milligram of error is 0.057° of tilt, 0.099° of heading at 60°. The 300 prints 100 µg of 10 s stability, so its share is 0.01°.</p>
<p>The <a href="/products/lkf-msn302/" class="text-blue-700 underline">LKF-MSN302</a> prints the same 0.1 °/h stability, a tighter full-temperature row (0.3 against 0.6) and a tighter attitude row (0.05° against 0.2°). Both point at how well the unit knows horizontal: at 60°, 0.2° of attitude uncertainty is 0.35° of heading.</p>`,
      },
      {
        h2: 'Time, and what 2 s start-up does not mean',
        html: `<p>All three print ≤2 s start-up. That is power-on to valid output, not the time to find north.</p>
<p>The two terms move opposite ways. Angle random walk falls with the square root of averaging time: 60 s at 0.01 °/√h leaves 0.078 °/h, 600 s leaves 0.024 °/h. Bias drift grows instead, so one minute to ten buys 3.2 on noise and hands back whatever the bias wandered in the extra nine.</p>
<p>Where the optimum sits depends on the thermal environment. Ask for the averaging time behind the accuracy figure and the temperature band it was taken in. A 1 x secL row measured over 30 s in a lab is not what you see at a shaft bottom in January.</p>`,
      },
      {
        h2: 'Choosing between the three units',
        html: `<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Model</th>
      <th class="py-2 pr-3">North seeking, 1σ</th>
      <th class="py-2 pr-3">Gyro range</th>
      <th class="py-2 pr-3">Bias stability, 10 s</th>
      <th class="py-2 pr-3">Full-temp bias, 3σ</th>
      <th class="py-2 pr-3">Mass</th>
      <th class="py-2 pr-3">Operating temp</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-MSN302</td>
      <td class="py-2 pr-3">≤0.5 secL</td>
      <td class="py-2 pr-3">±200 °/s</td>
      <td class="py-2 pr-3">≤0.1 °/h</td>
      <td class="py-2 pr-3">≤0.3 °/h</td>
      <td class="py-2 pr-3">100 g</td>
      <td class="py-2 pr-3">-40 to +85 °C</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-MSN300</td>
      <td class="py-2 pr-3">≤1 secL</td>
      <td class="py-2 pr-3">±200 °/s</td>
      <td class="py-2 pr-3">≤0.1 °/h</td>
      <td class="py-2 pr-3">≤0.6 °/h</td>
      <td class="py-2 pr-3">145 g</td>
      <td class="py-2 pr-3">-40 to +120 °C</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-MSN300H</td>
      <td class="py-2 pr-3">≤2.5 secL</td>
      <td class="py-2 pr-3">±500 °/s</td>
      <td class="py-2 pr-3">≤0.5 °/h</td>
      <td class="py-2 pr-3">≤1.5 °/h</td>
      <td class="py-2 pr-3">145 g</td>
      <td class="py-2 pr-3">-40 to +120 °C</td>
    </tr>
  </tbody>
</table>
<p>Rate range comes before accuracy. ±200 °/s is 33 rpm, ±500 °/s is 83 rpm. If the body turns faster than 33 rpm while measuring, the 300 clips, and the <a href="/products/lkf-msn300h/" class="text-blue-700 underline">LKF-MSN300H</a> is the only one that works, at 2.5 times the heading budget and five times the bias stability.</p>
<p>Common to all three: 5 to 12 V, ≤2 W, 200 Hz update, 6.06 g RMS, 500 g / 1 ms.</p>
<ul class="list-disc pl-5 space-y-2">
  <li><strong>The latitude band,</strong> because it multiplies the accuracy row.</li>
  <li><strong>The plinth tolerance,</strong> because at 60°N a tenth of a degree of tilt is 0.17° of heading.</li>
  <li><strong>The temperature swing during the measurement,</strong> because it decides which bias row applies.</li>
  <li><strong>Whether the platform stands still,</strong> because motion breaks the two-reading method.</li>
</ul>
<p>Send those four and the time you can afford per station. We will say which clears the budget. Full range on the <a href="/products/imu/" class="text-blue-700 underline">IMU and north seeker page</a>.</p>`,
      },
    ],
    faq: [
      {
        q: 'The sheet says 1°, but my unit reads 1.4° at the site. Is it faulty?',
        a: 'Check the latitude first. A 1 x secL row is 1.0° at the equator, 1.15° at 30°N, 1.41° at 45° and 2.0° at 60°. If the acceptance test was written at sea level near the equator and the site is at 50°N, the number you should expect is 1.56°, not 1.0°. The unit is doing what the row says. A second cause is leveling: one degree of tilt costs 0.58° of heading at 30°N and 1.73° at 60°N, so a plinth that was eyeballed can produce exactly this complaint.',
      },
      {
        q: 'Start-up is 2 seconds. Does that mean it finds north in 2 seconds?',
        a: 'No. Start-up is power-on to valid output, which is a data link and a self-test, not a north fix. The 2 s row appears on all three units here and says nothing about the integration time behind the accuracy figure. That time is set by how long you average the two opposite readings, and it trades against bias drift. Ask the supplier for it explicitly, along with the temperature band it was measured in.',
      },
      {
        q: 'Can it find north while the vehicle is moving?',
        a: 'Not by this method. The two-reading approach assumes the case rotates only by the 180° you command, so any motion of the platform between readings lands in the answer and cannot be separated from Earth rotation. A north seeker is a stationary instrument: park, level, measure, then carry the azimuth into the traverse. If the platform has to keep moving, the problem is in-motion alignment and it needs a different instrument and a different specification.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSN300', href: '/products/lkf-msn300/', caption: '1 x secL MEMS north finder, 145 g, -40 to +120 °C' },
      { model: 'LKF-MSN302', href: '/products/lkf-msn302/', caption: '0.5 x secL north finder, 100 g, 47 x 47 x 35.5 mm' },
      { model: 'LKF-MSN300H', href: '/products/lkf-msn300h/', caption: '2.5 x secL, ±500 °/s rate range for high-dynamic bodies' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },

  {
    slug: 'rugged-imu-design',
    title: 'Rugged IMU Design: Why 30 g for 11 ms Can Be Harder Than 500 g for 1 ms',
    description:
      'A rugged IMU sheet prints a shock figure, two temperature ranges and maybe an MTBF, and three of those four rows get read wrong. How to convert a shock pulse into displacement, why the 30 g row can move the sensor 7.2 times further than the 500 g row, and what 20,000 h MTBF actually leaves after one year.',
    date: '2026-11-03',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'The boom of a 22-tonne excavator',
        html: `<p>A rugged IMU on the boom pivot of a 22-tonne excavator cutting a trench on a limestone bench feeds the grade display, so the operator stops the teeth at design depth instead of sending a man down with a level and a staff.</p>
<p>Geometry sets the requirement. At a 4.5 m radius, 0.1 degrees of boom angle is 4,500 x tan(0.1) = 7.9 mm at the teeth against a 10 mm tolerance. A 1 degree sensor would be 78.6 mm, useless. That is why a 0.1 degree part is on the machine.</p>
<p>The same boom carries a hydraulic breaker at 600 blows a minute, six hours a day, 250 days a year: 54 million pulses a year through the same bolts. Ambient runs -10 C at dawn to +42 C in the afternoon, so the housing swings 52 K twice a day, 500 cycles a year and 2,500 over a five-year life.</p>
<p>One machine, three questions: impulse, cycles, drift.</p>`,
      },
      {
        h2: 'Shock is three numbers, not one',
        html: `<p>Most harsh environment IMU enquiries arrive with one figure: 500 g, 1,000 g or 15,000 g. Peak alone says little. Damage depends on how far the part moves and how fast.</p>
<p>Take a half sine pulse, the waveform on most sheets here. Displacement is A t squared over pi, velocity change 2 A t over pi. Three real rows:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Row as printed</th>
      <th class="py-2 pr-3">Peak displacement</th>
      <th class="py-2 pr-3">Velocity change</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">500 g / 1 ms</td>
      <td class="py-2 pr-3">1.56 mm</td>
      <td class="py-2 pr-3">3.12 m/s</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">1,000 g / 1 ms</td>
      <td class="py-2 pr-3">3.12 mm</td>
      <td class="py-2 pr-3">6.24 m/s</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">30 g / 11 ms</td>
      <td class="py-2 pr-3">11.3 mm</td>
      <td class="py-2 pr-3">2.06 m/s</td>
    </tr>
  </tbody>
</table>
<p>The 30 g row has the gentlest peak on the page and moves the sensor 7.2 times further than the 500 g row. With 2 mm of clearance before the housing bottoms out, the 500 g event passes and the 30 g event hits metal.</p>
<p>The same cell hides powered against unpowered: the MEMS chip prints 500 g for 1 ms running and 10,000 g for 10 ms off, and that second figure certifies the die did not crack, not that the bias survived.</p>
<p>A row with no duration or waveform cannot be converted. The <a href="/products/lkf-msu304/" class="text-blue-700 underline">LKF-MSU304</a> prints 1,000 g with no time; the LKF-MNU107 prints 15,000 g / 10 ms without naming the waveform. Ask before you size a mount.</p>`,
      },
      {
        h2: 'What the sheets actually print',
        html: `<p>Read down the shock column and the ordering is not by price or accuracy. The 2 deg/h gyro prints 500 g, the 0.15 deg/h IMU prints 1,000 g, the 20 deg/h unit prints 15,000 g. A machine mount, a pod, a gun launch.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Unit</th>
      <th class="py-2 pr-3">Shock as printed</th>
      <th class="py-2 pr-3">Vibration</th>
      <th class="py-2 pr-3">Operating</th>
      <th class="py-2 pr-3">Storage</th>
      <th class="py-2 pr-3">MTBF</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-MTG200</td>
      <td class="py-2 pr-3">500 g / 1 ms</td>
      <td class="py-2 pr-3">6.06 g RMS, 20-2000 Hz</td>
      <td class="py-2 pr-3">-40 to 80 C</td>
      <td class="py-2 pr-3">-55 to 85 C</td>
      <td class="py-2 pr-3">not printed</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-MSU304</td>
      <td class="py-2 pr-3">1,000 g, no duration</td>
      <td class="py-2 pr-3">13 g RMS</td>
      <td class="py-2 pr-3">-50 to 80 C, -50 start / -55 operating</td>
      <td class="py-2 pr-3">-55 to 85 C</td>
      <td class="py-2 pr-3">not printed</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-MSU204B</td>
      <td class="py-2 pr-3">30 g / 11 ms half sine</td>
      <td class="py-2 pr-3">6.06 g, 10-2000 Hz</td>
      <td class="py-2 pr-3">no row</td>
      <td class="py-2 pr-3">no row</td>
      <td class="py-2 pr-3">20,000 h</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-MNU107</td>
      <td class="py-2 pr-3">15,000 g / 10 ms</td>
      <td class="py-2 pr-3">6.06 g RMS</td>
      <td class="py-2 pr-3">-40 to 80 C</td>
      <td class="py-2 pr-3">-55 to 85 C</td>
      <td class="py-2 pr-3">not printed</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">LKF-FS60 (FOG)</td>
      <td class="py-2 pr-3">not printed</td>
      <td class="py-2 pr-3">4.2 g, 20-2000 Hz</td>
      <td class="py-2 pr-3">-40 to 70 C</td>
      <td class="py-2 pr-3">-50 to 70 C</td>
      <td class="py-2 pr-3">not printed</td>
    </tr>
  </tbody>
</table>
<p>The fiber optic unit prints no shock figure, because its element is a coil of fiber, not a moving mass. That is an omission, not toughness, and it leaves the load on the bracket.</p>`,
      },
      {
        h2: 'Temperature: three rows, not one',
        html: `<p>The LKF-MTG200 quotes -40 to +80 C operating and -55 to +85 C storage. The <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> quotes -40 to +70 and -50 to +70: zero headroom at the hot end, so a sealed container in July sun passes +70 with the unit off.</p>
<p>The MSU304 is the only sheet here that splits the row: -50 to +80, or -50 start and -55 operating. A unit that boots at -50 can sit outside its quoted band for the first minutes, and the first fix of the day happens in that window.</p>
<p>The MSU204A and 204B print no operating temperature. Absence is not a capability.</p>
<p>The bias rows show the same split. The MTG200 prints 30 deg/h full temperature at 3 sigma against 2 deg/h at 10 s, a gap of 15 times. At 25 C the 2 governs; on a boom in February the 30 governs.</p>`,
      },
      {
        h2: 'MTBF is a rate, not a life',
        html: `<p>The MSU204B prints 20,000 h MTBF and the MSU105 prints 10,000 h. Both read as service life. They are not.</p>
<p>Reliability over a period is e to the minus t over MTBF. At 8,760 hours of running, 20,000 h gives exp(-0.438) = 0.645: 64.5 per cent of units finish year one without repair. Five years, 43,800 h, gives 11.2 per cent. At 10,000 h, year one gives 41.6 per cent.</p>
<p>MTBF counts random failures only. It assumes a constant rate and does not model wear. Those 54 million shock pulses are wear, and no sheet here prints a cycle life for the bracket or the solder joints. That number comes from a qualification test on your mount.</p>`,
      },
      {
        h2: 'What to write into the purchase spec',
        html: `<ul class="list-disc pl-5 space-y-2">
  <li><strong>Shock as peak, duration and waveform, together.</strong> A bare g figure is not a specification.</li>
  <li><strong>Powered or unpowered, and what the row certifies.</strong> No damage, or bias still inside its band afterwards. Different tests.</li>
  <li><strong>Cold start and operating temperature as two rows,</strong> with the settling time at the cold end.</li>
  <li><strong>The temperature behind each bias row,</strong> plus the sigma and the smoothing window.</li>
  <li><strong>Sealing as a test report, not an adjective.</strong> No IP number appears on any sheet in this range; the MSU304 text says sealed with internal damping, which is a design statement.</li>
</ul>
<p>The <a href="/products/lkf-mtg200/" class="text-blue-700 underline">LKF-MTG200</a> is the three-axis MEMS gyro behind the pod rows here; the <a href="/products/mems-gyroscopes/" class="text-blue-700 underline">MEMS gyroscope range</a> carries it with the chip and satellite assemblies.</p>
<p>Send the duty cycle, the ambient band and the mount clearance, and we will tell you which rows to hold us to.</p>`,
      },
    ],
    faq: [
      {
        q: 'My supplier quotes 1,000 g shock. Is that enough for a machine-mounted IMU?',
        a: 'Not as written. A peak with no duration and no waveform cannot be converted into displacement, and displacement is what breaks mounts. 1,000 g for 1 ms on a half sine moves the part 3.12 mm at 6.24 m/s; 30 g for 11 ms moves it 11.3 mm at 2.06 m/s. The second event is gentler on paper and harder on hardware. Ask for all three numbers, then compare with the clearance you have.',
      },
      {
        q: 'The unit is rated -40 C but it misbehaved at -35 C on a cold morning. Why?',
        a: 'Check whether the row covers start or operation. The MSU304 splits them: -50 start, -55 operating. A unit can boot inside its start limit and still be outside its quoted bias band until the case warms, and the first fix of the day is taken in that window. Ask for settling time at the cold end and for the temperature at which the bias row was measured.',
      },
      {
        q: 'MTBF is 20,000 hours. How long will the unit actually last?',
        a: 'Longer than 20,000 hours, in the sense that MTBF is not a lifetime. It is a failure rate: reliability over t hours is exp(-t/MTBF), so at 20,000 h about 64.5 per cent of units finish a year of continuous running without repair and 11.2 per cent finish five years. It also covers random failures only. Wear from repeated shock or thermal cycling is outside the model entirely.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MTG200', href: '/products/lkf-mtg200/', caption: 'Three-axis MEMS gyro, 500 g / 1 ms, -40 to 80 C' },
      { model: 'LKF-MSU304', href: '/products/lkf-msu304/', caption: 'Sealed MEMS IMU with internal damping, 13 g RMS' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, 4.2 g vibration, -40 to +70 C' },
    ],
    relatedCategory: { name: 'MEMS Gyroscopes', href: '/products/mems-gyroscopes/' },
  },

  {
    slug: 'calibration-of-inertial-sensors',
    title: 'IMU Calibration from Rate Table to Field: What Each Step Proves',
    description:
      'IMU calibration answers three separate questions and a rate table settles only one of them. What ±3 arcsec buys, why the smallest commanded rate is 72 times a 0.05 deg/h bias row, and why the full-temperature row runs five to thirty-six times the room-temperature one.',
    date: '2026-11-02',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'One unit, three claims',
        html: `<p>Twenty LKF-FS60 units arrive at a goods-in bench. One goes onto a plate, a script runs for an hour, and the printout reads 0.6 °/h against a 0.05 °/h datasheet row. The unit is quarantined.</p>
<p>IMU calibration produces three claims that get read as one. Stability over time is referenced against the sensor's own history. Absolute bias and scale factor are referenced against a known angle and rate. Temperature behaviour is referenced against a chamber and a fitted model. A rate table settles the second claim only, yet goods-in disputes ask it for all three.</p>`,
      },
      {
        h2: 'What the table angle is worth',
        html: `<p>Both turntables here quote ±3 arcsec on rotation and positioning. The figure means two different things.</p>
<p>As a tilt, 3 arcsec is 8.3 × 10⁻⁴ degrees. At 45 degrees latitude Earth rate's horizontal component is 15.041 × cos(45) = 10.6 °/h, so an axis 3 arcsec off horizontal leaks 1.5 × 10⁻⁴ °/h, about 1/300 of a 0.05 °/h row. The table is not your error source. The fixture is: a 2 degree shim under one corner leaks 10.6 × sin(2) = 0.37 °/h, nearly double the A-grade 0.20 °/h.</p>
<p>Hold that leak to a tenth of the row and the plate must sit within arcsin(0.005 / 10.6) = 0.027 degrees, or 1.6 arcmin. A ±3 arcsec table is thirty times tighter than the job needs.</p>
<p>As a full turn, 3 arcsec is 3/1,296,000 of a revolution, 2.3 ppm, the ceiling on any scale factor taken from the table. A 2 ppm reference certifies a 50 ppm row twenty times over, which is what the FS60 prints on B and C.</p>
<p>The table stops being overkill at the accelerometer. A face 3 arcsec off level puts 1.45 × 10⁻⁵ g on the sensor, 14.5 µg. The LKF-FSI400 prints 10 µg of 10 s stability and 1 µg of Allan, so a ±3 arcsec fixture cannot resolve its absolute bias. It can watch that bias move: variation needs the fixture still, not right.</p>`,
      },
      {
        h2: 'Rate is not read off the dial',
        html: `<p>The <a href="/products/lkf-dt300a/" class="text-blue-700 underline">LKF-DT300A</a> commands ±0.001 to ±1000 °/s at 400 °/s² or better. The decisive row is rate accuracy and stability: 2 × 10⁻³ at 1° averaging, quoted at ω ≤ 1 °/s.</p>
<p>Treat that as an absolute rate reference and the test collapses. Two parts in a thousand at 1 °/s is 0.002 °/s, or 7.2 °/h, which measures a 0.05 °/h bias with a 7 °/h ruler. The slow end fails the same way: 0.001 °/s is 3.6 °/h, seventy times the bias row.</p>
<p>So bias is measured at rest, and scale factor as angle over time: index to a mark, run, index to the stop, read the encoder, divide by the clock. Over 360 degrees, 3 arcsec is 2.3 ppm. The 2 × 10⁻³ row covers rate ripple, which is what you sweep 1, 10 and 100 °/s to find scale factor nonlinearity.</p>`,
      },
      {
        h2: 'The row that comes out of the chamber',
        html: `<p>Every FOG and IMU sheet prints a room-temperature row and a full-temperature row. Their ratio is what the thermal model removed.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Unit, gyro axis</th>
      <th class="py-2 pr-3">Room temperature</th>
      <th class="py-2 pr-3">Full temperature</th>
      <th class="py-2 pr-3">Ratio</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">FS60 A</td>
      <td class="py-2 pr-3">≤0.20 °/h, 1σ, 10 s</td>
      <td class="py-2 pr-3">≤1 °/h</td>
      <td class="py-2 pr-3">5×</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">FS60 B</td>
      <td class="py-2 pr-3">≤0.10 °/h</td>
      <td class="py-2 pr-3">≤0.5 °/h</td>
      <td class="py-2 pr-3">5×</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">FS60 C</td>
      <td class="py-2 pr-3">≤0.05 °/h</td>
      <td class="py-2 pr-3">≤0.3 °/h</td>
      <td class="py-2 pr-3">6×</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">MSU105</td>
      <td class="py-2 pr-3">≤10 °/h</td>
      <td class="py-2 pr-3">≤360 °/h</td>
      <td class="py-2 pr-3">36×</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">FSI400</td>
      <td class="py-2 pr-3">≤0.01 °/h</td>
      <td class="py-2 pr-3">≤0.01 °/h, 3σ</td>
      <td class="py-2 pr-3">1×</td>
    </tr>
  </tbody>
</table>
<p>The FSI400 row reads 1 on a sigma mismatch, 3 sigma against 1 sigma, so the true ratio is lower and the model absorbed the temperature term down to the measurement floor. The MSU105 ratio of 36 says the opposite. A MEMS model cannot pull bias back to 10 °/h across -40 to +85 °C, so 360 °/h governs a cold morning.</p>
<p>That row needs a chamber. The <a href="/products/lkf-3fdt550wk/" class="text-blue-700 underline">LKF-3FDT550WK</a> spans -55 to +100 °C with 40 kg on a Ø550 table. The unit range is narrower, -40 to +70 on an FS60, so a sweep uses 110 of the chamber's 155 degrees one way, 220 round trip, dwelling at every point. Forty kilograms in 223 litres does not follow the air. The payload is the lag.</p>
<p>Three axes add geometry. The 3FDT550WK quotes ±3 arcsec perpendicularity and axis intersection inside a Ø0.5 mm sphere. If the axes do not cross at one point, a rate about one axis is also a translation at the others, and the accelerometers read centripetal acceleration as tilt.</p>`,
      },
      {
        h2: 'What a goods-in bench can check',
        html: `<p>A bench, a level, a supply and a script cover three of the five checks below.</p>
<ul class="list-disc pl-5 space-y-2">
  <li><strong>Turn-on repeatability.</strong> Power-cycle ten times, settle, record the first minute, compare the spread to the repeatability row. On the FS60 and the MSU105 that row prints the same number as stability.</li>
  <li><strong>Relative stability over hours.</strong> One unit, one orientation, no absolute reference. The fixture has to be still, not level, the one thing a bench does as well as a table.</li>
  <li><strong>Gross scale factor.</strong> An index mark and a stopwatch catch a unit off by a percent. They will not give 2.3 ppm.</li>
  <li><strong>Absolute bias.</strong> No, not without 1.6 arcmin leveling and a logged case temperature. A 2 degree tilt is 0.37 °/h of Earth rate.</li>
  <li><strong>Full temperature.</strong> No. That is the chamber, and it decides a January morning.</li>
</ul>`,
      },
      {
        h2: 'What to write into the purchase spec',
        html: `<p>Ask for the temperature behind each row: a bias figure with no temperature qualifier is a room-temperature figure and will not describe a unit in a vehicle. Ask for the smoothing window and sigma. Ask whether a row is per-unit or batch-verified, because a batch number is a design claim and a unit number is a measurement. The FS60 settles in under 10 s, so anything logged before that is warm-up.</p>
<p>The <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> page carries the rows used here; the <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices and test equipment</a> range carries the tables that produce them.</p>
<p>Send the drift budget and the temperature range your platform actually sees, and we will tell you which rows to hold us to.</p>`,
      },
    ],
    faq: [
      {
        q: 'My unit reads 0.6 deg/h on the bench against a 0.05 deg/h row. Is it out of spec?',
        a: 'Not from that test. A 2 degree tilt in the mounting leaks 0.37 deg/h of Earth rate, and peak-to-peak of 1 s samples runs several times the 1 sigma of 10 s averages on the same data. Add a few degrees of case drift and 0.6 is the bench talking. To prove a unit out of spec you need the plate leveled to about 1.6 arcmin, the case temperature held and logged, and the statistic matched to the row.',
      },
      {
        q: 'Do I need a thermal chamber turntable, or can I calibrate at 20 C?',
        a: 'It depends which row governs your application. An MSU105 quotes 10 deg/h at room temperature and 360 deg/h full temperature, a factor of 36. In a rack at 25 C the room row is the honest one and a bench is enough. On a mast from -20 to +50 the 360 deg/h row governs, and no room-temperature calibration predicts it.',
      },
      {
        q: 'How accurate does my rate table have to be?',
        a: 'For bias, 3 arcsec is already 300 times tighter than the row requires, so your leveling dominates. For scale factor, one full turn at 3 arcsec is 2.3 ppm, which certifies a 50 ppm row with twenty times margin. The number that usually binds is neither: it is temperature stability of the fixture over the run, plus whatever you are using as a clock.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-DT300A', href: '/products/lkf-dt300a/', caption: 'Single-axis rate-position table, ±0.001 to ±1000 deg/s' },
      { model: 'LKF-3FDT550WK', href: '/products/lkf-3fdt550wk/', caption: 'Three-axis thermal-chamber table, -55 to +100 C' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, 0.05 deg/h C grade' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },

  {
    slug: 'surveying-ins-guide',
    title: 'Surveying INS: What PPK Post-Processing Buys a Mobile Mapping Rig',
    description:
      'A mobile mapping rig fails on attitude, not position: at 200 m, 0.06 degrees of tilt is 21 cm of surface error while RTK position is 2 cm. What the post-processing rows buy, why a FOG does not fix heading in real time, and which four rows to ask for instead.',
    date: '2026-11-01',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'A 200 m corridor on a county road',
        html: `<p>A mobile mapping rig scanning a 200 m road corridor does not fail on position. RTK holds 0.02 m plus 1 ppm, which is 2 cm at that range. It fails on attitude, because attitude error multiplies by range and position error does not. At 200 m, 0.06 degrees of real-time roll puts 21 cm of error on the surface. The same unit, post-processed, quotes 0.01 degrees, which is 3.5 cm.</p>
<p>That gap is what a surveying INS is for. It is a separate purchase from the mobile mapping INS that only feeds a live display.</p>
<p>Take a road widening job. The client wants the 200 m corridor, both slopes and the trench line, at 3 cm relative accuracy. The truck runs 40 km/h, 11.1 m/s, so 8 km takes 12 minutes.</p>
<p>Position does not constrain this. 0.02 m plus 1 ppm over 200 m is 0.0202 m. Two centimetres against a 3 cm budget. Attitude does: a boresight rotated by theta displaces a point at range R by R tan(theta), and the displacement grows with every metre out.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Attitude error (1 sigma)</th>
      <th class="py-2 pr-3">Error at 50 m</th>
      <th class="py-2 pr-3">100 m</th>
      <th class="py-2 pr-3">200 m</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">0.5°</td>
      <td class="py-2 pr-3">44 cm</td>
      <td class="py-2 pr-3">87 cm</td>
      <td class="py-2 pr-3">175 cm</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">0.2°</td>
      <td class="py-2 pr-3">17 cm</td>
      <td class="py-2 pr-3">35 cm</td>
      <td class="py-2 pr-3">70 cm</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">0.1°</td>
      <td class="py-2 pr-3">8.7 cm</td>
      <td class="py-2 pr-3">17 cm</td>
      <td class="py-2 pr-3">35 cm</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">0.06°</td>
      <td class="py-2 pr-3">5.2 cm</td>
      <td class="py-2 pr-3">10 cm</td>
      <td class="py-2 pr-3">21 cm</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">0.01°</td>
      <td class="py-2 pr-3">0.9 cm</td>
      <td class="py-2 pr-3">1.7 cm</td>
      <td class="py-2 pr-3">3.5 cm</td>
    </tr>
  </tbody>
</table>
<p>Read the table backwards and it gets worse. A 3 cm budget survives to 172 m at 0.01 degrees, to 29 m at 0.06, and to 8.6 m at 0.2. The 200 m corridor in the brief cannot be held at 3 cm by any attitude figure printed on a datasheet. It gets held by scanning in shorter blocks and tying each one to control points. What the sensor buys is how long those blocks can be.</p>`,
      },
      {
        h2: 'What the post-processing row changes',
        html: `<p>One unit prints four attitude rows instead of two. The <a href="/products/lkf-fsu305/" class="text-blue-700 underline">LKF-FSU305</a> quotes 0.5 degrees heading and 0.06 degrees horizontal in real time, then 0.06 and 0.01 after post-processing. Heading improves 8.3 times, attitude 6.</p>
<p>Forward and backward smoothing does not give 8.3 by itself. Two passes carrying independent errors buy the square root of two, 1.41. The rest comes from what a second pass can see: the whole run, both ends of it, and any return to a known point. A bias that wandered through twelve minutes gets fitted over twelve minutes instead of estimated from the last hundred seconds.</p>
<p>The number only exists if the box logs raw observations. A live-only unit outputs a solved position and attitude, and discards the increments a smoother needs. Ask for the log format before you buy the post-processing figure.</p>`,
      },
      {
        h2: 'Four configurations, one table',
        html: `<p>Here is what the catalogue supports, with the surface error at 200 m computed for each printed attitude figure.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3"></th>
      <th class="py-2 pr-3">MSU105, 1 m baseline</th>
      <th class="py-2 pr-3">MSU105, single antenna</th>
      <th class="py-2 pr-3">FSU305 real-time</th>
      <th class="py-2 pr-3">FSU305 post-processed</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Heading (1 sigma)</td>
      <td class="py-2 pr-3">0.2°</td>
      <td class="py-2 pr-3">0.5°</td>
      <td class="py-2 pr-3">0.5°</td>
      <td class="py-2 pr-3">0.06°</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Horizontal attitude (1 sigma)</td>
      <td class="py-2 pr-3">0.1°</td>
      <td class="py-2 pr-3">0.2°</td>
      <td class="py-2 pr-3">0.06°</td>
      <td class="py-2 pr-3">0.01°</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Worst axis at 200 m</td>
      <td class="py-2 pr-3">70 cm</td>
      <td class="py-2 pr-3">175 cm</td>
      <td class="py-2 pr-3">175 cm</td>
      <td class="py-2 pr-3">21 cm</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Gyro bias stability, 10 s</td>
      <td class="py-2 pr-3">≤10 °/h</td>
      <td class="py-2 pr-3">≤10 °/h</td>
      <td class="py-2 pr-3">≤0.5 °/h</td>
      <td class="py-2 pr-3">same hardware</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Available same day</td>
      <td class="py-2 pr-3">yes</td>
      <td class="py-2 pr-3">yes</td>
      <td class="py-2 pr-3">yes</td>
      <td class="py-2 pr-3">no</td>
    </tr>
  </tbody>
</table>
<p>Read the heading row. In real time the FOG unit is no better than the <a href="/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105</a> on a single antenna, because both are limited by a 0.5 degree figure, and heading is the axis that scales with range. What the FOG changes is the fourth row, and that only shows up when satellites drop out.</p>
<p>Post-processing takes the worst axis from 175 cm to 21 cm. At 200 m and 3 cm that is still seven times over budget, and the residual is heading. The fix from there is a longer antenna baseline or a shorter scan block, not a better gyro.</p>`,
      },
      {
        h2: 'When the answer has to be today',
        html: `<p>Not every job can wait. Stakeout, machine guidance and obstacle clearance work from a live solution, and a 12 minute run with a three hour turnaround breaks a paving schedule. On a mountain job or a night survey, a re-drive costs a day and a permit.</p>
<p>So crews that care about both run a split: real time for coverage and gross error, post-processing for the deliverable. That is a payload decision, not a sensor decision. It wants a unit that streams live and logs raw at once.</p>`,
      },
      {
        h2: 'Four rows worth asking for',
        html: `<p>Comparison sheets lead with 10 s bias stability because it is easy to test on a bench. Four other rows matter more on a survey vehicle.</p>
<ul class="list-disc pl-5 space-y-2">
  <li><strong>Full-temperature bias, not the 10 s figure.</strong> A truck roof runs from -5 °C before dawn to 45 °C at noon, and the bias moves with the case temperature.</li>
  <li><strong>Accelerometer full-temperature bias.</strong> This sets elevation, and elevation is the axis clients argue about. The MSU105 prints 5 mg for zero offset with no temperature qualifier on that row. The FSU305 prints 0.5 mg over temperature.</li>
  <li><strong>Antenna baseline.</strong> Heading is quoted against a baseline length. A 0.2 degree figure on 1 m is a different product from the same figure on 0.5 m.</li>
  <li><strong>Update rate against bandwidth.</strong> Both print in hertz and they are not the same number. Bandwidth is where the response rolls off; update rate is how often you get a solution. A 100 Hz output cannot feed a 200 Hz logger.</li>
</ul>`,
      },
      {
        h2: 'What to send us',
        html: `<p>Four numbers settle a survey purchase: the longest range you need the accuracy at, the accuracy the client will check, the speed you drive, and whether a base station is reachable. Those pick the grade and tell you whether post-processing is open to you at all. The <a href="/products/imu/" class="text-blue-700 underline">inertial measurement unit</a> range covers both the MEMS and FOG options in this article.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I get post-processing accuracy in real time?',
        a: 'No, and no one can. Smoothing uses data recorded after the point being estimated. What you can shorten is the gap when satellites drop. A FOG at 0.5 °/h holds heading to 0.0056 degrees over 40 s of loss, against 0.11 degrees for a 10 °/h MEMS unit. At 200 m that is 2 cm against 39 cm.',
      },
      {
        q: 'Does PPK need a base station on site?',
        a: 'It needs one of three things: a local base within radio range, a correction service, or precise ephemeris for PPP. Without any of them you have a real-time solution only. The inertial unit does not care which you use, but the receiver inside it has to support the mode you plan on.',
      },
      {
        q: 'Is a MEMS unit enough for a 3 cm survey?',
        a: 'At 200 m, no. At 20 m, yes, with a 1 m dual antenna: 0.1 degree horizontal attitude gives 3.5 cm there and 0.2 degree heading gives 7 cm. Whether that passes depends on corridor width against how far along it you run in one block.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FSU305', href: '/products/lkf-fsu305/', caption: 'FOG INS with post-processing attitude rows' },
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'MEMS INS, 30 g, 100 Hz' },
      { model: 'LKF-MSI105', href: '/products/lkf-msi105/', caption: 'MEMS INS, 2 cm RTK positioning' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },

  {
    slug: 'antenna-stabilization-sensors',
    title: 'Antenna Stabilization Sensor Selection: The Specs That Hold the Beam',
    description:
      'A stabilized pedestal rarely fails on the bias stability that leads every comparison sheet. It fails on full-temperature bias during the seconds the satellite is behind the mast, and on bandwidth against the servo crossover. Here is the arithmetic, run on a 26 m vessel in sea state 4.',
    date: '2026-10-31',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'A 26 m crew boat, a 1.2 m dish, eight degrees of roll',
        html: `<p>A crew transfer vessel holds station alongside a wind turbine in sea state 4. Roll runs 8 degrees on a 5 second period, pitch 2 degrees on 3.5. On the cabin roof a 1.2 m Ku-band dish must keep its boresight inside a quarter of the beam while the hull does all of that, and while the pedestal motor adds its own disturbance.</p>
<p>That is <strong>antenna stabilization</strong>: reject platform motion the servo cannot see, with a sensor inside the control loop that contributes its own lag, noise and bias to it. A <a href="/products/lkf-f2x64/" class="text-blue-700 underline">LKF-F2X64</a> dual-axis FOG and an <a href="/products/lkf-msu203/" class="text-blue-700 underline">LKF-MSU203</a> MEMS unit both quote at least 200 Hz. On this duty they do not separate on bandwidth. They separate on two rows further down.</p>`,
      },
      {
        h2: 'What the pedestal actually has to reject',
        html: `<p>Peak roll rate is 8 x 2pi / 5 = 10.0 °/s, peak pitch rate 2 x 2pi / 3.5 = 3.6 °/s. Worst phase sums to 13.6 against a ±400 °/s range, 3 percent of scale.</p>
<p>At 14.0 GHz the wavelength is 21.4 mm, so a 1.2 m aperture puts the half-power beamwidth near 70 x 21.4 / 1200 = 1.25 degrees. Budgeting a quarter of it gives 0.31 degrees, which costs 0.19 dB of loss under the Gaussian main-lobe approximation. A whole beamwidth would be 3 dB.</p>
<p>Holding 0.31 degrees against 8 degrees of roll at 0.2 Hz asks for 26x, 28 dB, at 0.2 Hz. A type-2 loop falls off as (f / fc) squared, so crossover must reach 0.2 x sqrt(26) = 1.0 Hz. Waves alone are covered there. Pedestals run 5 to 10 Hz because gear compliance and structural modes sit between, and a 1 Hz loop has no margin for them.</p>`,
      },
      {
        h2: 'Bandwidth, and the rows that separate the parts',
        html: `<p>At a 10 Hz crossover, sensor bandwidth only has to stay far enough above it that its lag does not eat phase margin. A first-order sensor lags arctan(f / fs): 2.9 degrees at 200 Hz, 11.3 at 50 Hz.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Spec</th>
      <th class="py-2 pr-3">F2X64</th>
      <th class="py-2 pr-3">F2X70</th>
      <th class="py-2 pr-3">MSU203</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Bias stability, 10 s</td>
      <td class="py-2 pr-3">≤1.0 / ≤0.5 °/h</td>
      <td class="py-2 pr-3">≤0.20 °/h</td>
      <td class="py-2 pr-3">≤2 °/h</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Full-temp bias</td>
      <td class="py-2 pr-3">≤1.0 / ≤0.5 °/h</td>
      <td class="py-2 pr-3">≤0.5 °/h</td>
      <td class="py-2 pr-3">≤30 °/h (3 sigma)</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Bandwidth</td>
      <td class="py-2 pr-3">≥200 Hz</td>
      <td class="py-2 pr-3">≥500 Hz</td>
      <td class="py-2 pr-3">≥200 Hz</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Range</td>
      <td class="py-2 pr-3">±400 °/s</td>
      <td class="py-2 pr-3">±400 °/s</td>
      <td class="py-2 pr-3">±500 °/s</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Settling time</td>
      <td class="py-2 pr-3">under 10 s</td>
      <td class="py-2 pr-3">under 100 s</td>
      <td class="py-2 pr-3">not quoted</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Weight</td>
      <td class="py-2 pr-3">300 ±50 g</td>
      <td class="py-2 pr-3">300 ±50 g</td>
      <td class="py-2 pr-3">52 ±5 g</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Operating temperature</td>
      <td class="py-2 pr-3">-40 to +65 °C</td>
      <td class="py-2 pr-3">-40 to +65 °C</td>
      <td class="py-2 pr-3">-40 to +80 °C</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Vibration condition</td>
      <td class="py-2 pr-3">4.2 g, 20 to 2000 Hz</td>
      <td class="py-2 pr-3">4.2 g, 20 to 2000 Hz</td>
      <td class="py-2 pr-3">6.06 g RMS</td>
    </tr>
  </tbody>
</table>
<p>The LKF-F2X70 halves the bias and more than doubles bandwidth, and charges 100 s of settling instead of 10. On a truck that powers up and drives, that is 90 extra seconds with no link. On a fixed mast it is irrelevant.</p>
<p>Two single-axis <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> units reach the same 300 g as one F2X64, plus two connector sets and an alignment the dual-axis part settles in the factory. Mass does not argue for the dual-axis unit. Build time does.</p>`,
      },
      {
        h2: 'Where the bias actually goes',
        html: `<p>A rate loop does not reject bias. The inner loop drives the motor until measured rate matches command. With bias b, balance holds when true rate plus b equals command, so the platform runs at command minus b. Bias becomes a standing rate error, and a rate error integrates into angle.</p>
<p>What removes it is the outer loop, reading a beacon or step-track error from the receiver. That loop is slow, under 1 Hz, and works only while the satellite is visible. The question is not what the bias is, but how long the beacon is blocked.</p>
<p>The mast shadows the dish for about 75 s during a come-about. At 0.5 °/h that is 0.5 x 75 / 3600 = 0.010 degrees. At 2 °/h, 0.042. At the 30 °/h full-temperature bound, 0.63, twice the budget. A news truck behind a building for eight minutes is worse: 480 s gives 0.067 at 0.5 °/h and 4.0 at 30 °/h.</p>
<p>Note which row that used. Full-temperature bias, not the 10 s stability that leads every comparison sheet. The radome runs from 20 below at night to 60 above in sun, and the bias moves with it. On the F2X64 the rows sit within a factor of two, 1.0 against 0.5. On the MEMS unit they are 15x apart, 30 against 2.</p>`,
      },
      {
        h2: 'Two rows that are on neither sheet',
        html: `<p>Two rows you need are on neither sheet. The first is vibration sensitivity. Both quote a vibration condition, 4.2 g swept 20 to 2000 Hz on the FOGs, 6.06 g RMS on the MEMS unit. Those are qualification levels, not coefficients. Neither gives rectification in °/h per g squared, so what a 2 g hull slap does to pointing cannot be computed from the sheet. A FOG has no moving mass, but its coil still strains. Test on your mount, or isolate and accept the lag.</p>
<p>The second is alignment. A 0.1 degree error between gyro axes and boresight is 0.1 degree of pointing error, a third of the budget, and no datasheet row covers it. Survey it in, or calibrate against a known satellite and store the offset.</p>
<p>One printed row goes against the FOG: both dual-axis units stop at +65 °C, the MEMS part runs to +80. A radome in Gulf sun reaches that limit. If the enclosure cannot be held under 65, the choice is made. The <a href="/products/fog-gyroscopes/" class="text-blue-700 underline">fiber optic gyroscope</a> range covers the 200 and 500 Hz parts in single, dual and three-axis form.</p>`,
      },
      {
        h2: 'What to send us',
        html: `<p>Four numbers settle a pedestal: largest platform rate and its frequency, longest beacon blockage, dish diameter and band, enclosure temperature. Those pick the grade, the settling time, and whether the +65 °C ceiling rules the FOG out. Send them and we will say which unit covers the case, including when the answer is the MEMS one.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can one dual-axis gyro serve both axes of an az/el pedestal?',
        a: 'For azimuth and elevation, yes, and both axes leave one housing already aligned to each other. If the mount also carries a cross-level axis to keep the dish out of gimbal lock near zenith, that third axis needs its own rate source. A dual-axis part covers two of three.',
      },
      {
        q: 'Does more sensor bandwidth make the antenna point better?',
        a: 'No. Pointing accuracy comes from the servo and the encoders. Bandwidth only decides how much phase the sensor takes out of the loop. At a 10 Hz crossover, 200 Hz costs 2.9 degrees of lag and 50 Hz costs 11.3, which is the difference between margin and none.',
      },
      {
        q: 'The MEMS unit is 52 g against 300 g. Why fit a FOG at all?',
        a: 'On a short blockage in a cool enclosure, do not. Fit the MEMS unit. The FOG earns its extra 250 g when the beacon is blocked for minutes rather than seconds, because its full-temperature bias is 0.5 °/h against 30. The MEMS part runs 15 °C hotter, so a hot radome can still favour it.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-F2X64', href: '/products/lkf-f2x64/', caption: 'Dual-axis FOG, 200 Hz bandwidth' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG for satcom-on-the-move' },
      { model: 'LKF-MSU203', href: '/products/lkf-msu203/', caption: 'MEMS IMU, 52 g' },
    ],
    relatedCategory: { name: 'Fiber Optic Gyroscopes', href: '/products/fog-gyroscopes/' },
  },

  {
    slug: 'marine-inertial-navigation',
    title: 'Marine Inertial Navigation: Why 1 nm/h Is an Accelerometer Spec',
    description:
      'A nautical mile per hour of pure inertial drift and an 0.1 mg accelerometer bias are the same number, read through an 84.4 minute Schuler loop. On a ship that loop, not the gyro, decides where you are after an hour.',
    date: '2026-10-30',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'A 60 m patrol vessel, twelve days, no stop for alignment',
        html: `<p>A 60 m patrol vessel casts off at 06:00, holds 12 knots, and works a box between 59 and 61 degrees north for twelve days. It does not stop to align. The inertial unit is switched on with the engine room already running and the hull still working against the fenders, and by the time the ship clears the breakwater the bridge expects to know which way it points.</p>
<p>That expectation separates <strong>marine inertial navigation</strong> from the same job on a drone. Sea motion is slow and large: a 15 degree roll on an 8 second period peaks at 11.8 degrees per second, under 4 percent of the ±300 deg/s range on an <a href="/products/lkf-fsi400/" class="text-blue-700 underline">LKF-FSI400</a>. Range is never the sea constraint. Three other numbers decide the outcome, and none of them is the headline bias stability: accelerometer bias through the Schuler loop, gyro bias accumulated over days, and the length of whatever antenna baseline the vessel can carry.</p>`,
      },
      {
        h2: 'Why the sheet quotes nautical miles per hour',
        html: `<p>An unaided inertial navigator does not let position error grow quadratically. Velocity and position are closed on gravity, and that loop resonates at the Schuler period, 2π√(R/g) with R at 6,371 km, which is 84.4 minutes.</p>
<p>Inside a closed loop, a constant accelerometer bias b holds a bounded offset of (b/g) × R. The 0.1 mg full-temperature bias on the FSI400 gives 0.1 × 10⁻³ × 6,371 km = 637 m, and the half-period peak is twice that, 1.27 km. Then the error comes back down.</p>
<p>One nautical mile is 1,852 m. The FSI400 sheet states pure inertial accuracy of ≤1 nmile/1h. That line and the accelerometer row above it are the same statement, with margin.</p>
<p>The <a href="/products/lkf-fsi301/" class="text-blue-700 underline">LKF-FSI301</a> carries a FOG core too, ±300 deg/s and 0.03 °/h, and its sheet has no nautical mile line at all. Its accelerometer full-temperature bias is 0.5 mg. Through the same loop that is 3,186 m of offset and a 6.4 km peak, five times the number above. Same gyro class, different position error, and the row that separates them is the accelerometer.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Row on the datasheet</th>
      <th class="py-2 pr-3">LKF-FSI301</th>
      <th class="py-2 pr-3">LKF-FSI400</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Gyro bias stability, 10 s</td>
      <td class="py-2 pr-3">≤0.03 °/h</td>
      <td class="py-2 pr-3">≤0.01 °/h</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Gyro Allan instability</td>
      <td class="py-2 pr-3">≤0.006 °/h</td>
      <td class="py-2 pr-3">≤0.001 °/h</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Accel full-temp bias, 3σ</td>
      <td class="py-2 pr-3">≤0.5 mg</td>
      <td class="py-2 pr-3">≤0.1 mg</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Schuler peak from that bias</td>
      <td class="py-2 pr-3">6.4 km</td>
      <td class="py-2 pr-3">1.3 km</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Pure inertial accuracy</td>
      <td class="py-2 pr-3">not quoted</td>
      <td class="py-2 pr-3">≤1 nmile/1h</td>
    </tr>
    <tr>
      <td class="py-2 pr-3">Size and mass</td>
      <td class="py-2 pr-3">177 × 132 × 99 mm, 3.5 kg</td>
      <td class="py-2 pr-3">212 × 155 × 125 mm, 5 kg</td>
    </tr>
  </tbody>
</table>`,
      },
      {
        h2: 'Heading is the one term that does not come back',
        html: `<p>Accelerometer bias makes position error oscillate back toward zero every 84.4 minutes. Heading error does not, because the Schuler loop moves position, not the platform's idea of north.</p>
<p>A gyro bias of 0.03 °/h is 0.72 degrees after a day and 8.6 degrees after twelve. At 12 knots the ship covers 533 km a day, so if heading sits 0.72 degrees off at the end of day one and no aid corrects it, every metre after that is displaced sideways by tan(0.72°), which reaches 6.7 km. That figure is why a GNSS aid is not optional on a long cruise.</p>
<p>That is the FSI400 case: 0.01 °/h accumulates 2.9 degrees over the same twelve days, not 8.6. The accelerometer row sets where you are after an hour. The gyro row sets what happens to the track after a week.</p>`,
      },
      {
        h2: 'You cannot stop a 60 m ship to align',
        html: `<p>A gyrocompass finds north by measuring the horizontal component of earth rate, which at 60 degrees north is 15.041 × cos 60 = 7.52 °/h. Both self north-seeking figures, ≤0.1 secL and ≤0.06 secL, are static measurements. At that latitude sec 60 = 2, so they become 0.2 and 0.12 degrees, and both assume a platform that is not moving.</p>
<p>A ship on a course line is not that platform. Turn acceleration, roll and heading change all sit in the same band as the 7.52 °/h being measured. The unit still has to output a heading, so the work moves into a filter: start from a coarse attitude, then pull heading in as GNSS velocity arrives.</p>
<p>Read that as a schedule problem first. If the operating profile keeps the vessel alongside for two hours before sailing, a static north seek at 0.12 degrees is available and cheap. If it casts off ten minutes after the generator starts, plan for a dynamic alignment and accept a wider heading through the first half hour.</p>`,
      },
      {
        h2: 'The antenna baseline decides whether you need a gyro at all',
        html: `<p>Two antennas on one receiver produce heading from the vector between them, and the noise is set by the baseline, not the receiver. With 2 cm of RTK noise the error is atan(0.02/L):</p>
<ul class="list-disc pl-6 space-y-2">
<li>1 m baseline: 1.15 degrees</li>
<li>5 m: 0.23 degrees</li>
<li>10 m: 0.12 degrees</li>
<li>30 m: 0.04 degrees</li>
</ul>
<p>Put those against the seeker spec and the selection question answers itself. 0.1 secL is 0.115 degrees at 30 degrees latitude and 0.2 at 60. A 10 m baseline matches a 0.1 secL seeker at 30 degrees latitude. A 1 m baseline on a small craft is ten times worse than the same seeker. On a 200 m ship with 30 m between antennas the receiver wins on heading, and the gyro earns its place by holding that heading when the fix drops or the crane shadows an antenna.</p>
<p>The GNSS says where the antennas are. The inertial unit says where the hull points in between.</p>`,
      },
      {
        h2: 'What to send us',
        html: `<p>Three numbers size a marine inertial build faster than any accuracy target: the longest run without a GNSS fix, the heading tolerance at the end of that run, and the antenna baseline the deck allows. Send those and we will tell you which unit covers the case, including when neither does. The <a href="/products/inertial-navigation-systems/" class="text-blue-700 underline">INS and GNSS navigation</a> range covers the grades on either side.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can a marine INS run a twelve day patrol with no GNSS at all?',
        a: 'Not at 1 nm/h. That figure is a one hour bound, and heading error does not return the way position error does: 0.03 °/h is 8.6 degrees after twelve days. The unit needs GNSS or another aid to bound heading. What the inertial core does is carry the ship through the gaps between fixes and keep attitude through turns.',
      },
      {
        q: 'Does a long antenna baseline remove the need for a gyro?',
        a: 'It removes the steady-state need on a large vessel. At 30 m and 2 cm of RTK noise, heading noise is 0.04 degrees, better than a 0.1 secL seeker at any latitude. It does not cover an outage, a multipath patch, or the hours alongside when a crane sits between the antennas.',
      },
      {
        q: 'The spec says 0.1 secL. What is that in degrees?',
        a: 'Divide by cos(latitude). 0.115 degrees at 30, 0.14 at 45, 0.2 at 60. At 70 degrees the cosine is 0.34 and the same hardware becomes a 0.3 degree seeker, which is the reason high latitude work either buys the better grade or takes a longer measurement.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FSI301', href: '/products/lkf-fsi301/', caption: 'FOG/GNSS integrated navigation, 0.03 °/h' },
      { model: 'LKF-FSI400', href: '/products/lkf-fsi400/', caption: 'FOG/GNSS INS, 1 nmile/h pure inertial' },
    ],
    relatedCategory: { name: 'INS / GNSS Navigation', href: '/products/inertial-navigation-systems/' },
  },

  {
    slug: 'rtk-gnss-explained',
    title: 'RTK GNSS Explained: Why Centimeter Position Changes IMU Selection',
    description:
      'A 2 cm RTK fix does not cancel a gyro bias. It shortens the window in which the bias can act, and that window is set by fix rate, outage length and platform speed.',
    date: '2026-10-29',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'A tractor, a treeline, and a 3 cm row',
        html: `<p>Picture a 200 hp row-crop tractor on 0.75 m rows, auto-steering at 1.5 m/s (5.4 km/h) with an <strong>RTK GNSS</strong> receiver, base station 4 km away, and a grower who will accept 3 cm of cross-track error at the shank. Halfway down a 400 m pass the machine enters a poplar treeline and drops from a fixed to a float solution for 25 seconds.</p>
<p>That 25 seconds is where IMU selection gets decided. Centimeter level positioning does not cancel a gyro bias. It shortens the window in which the bias can act. Three numbers set that window: the interval between fixes, the length of the outage, and platform speed. Each maps to a datasheet line, none of them the receiver accuracy headline.</p>`,
      },
      {
        h2: 'What 0.02 m plus 1 ppm adds up to',
        html: `<p>The <a href="/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105</a> page lists horizontal position as 3 m single-point and 0.02 m + 1 ppm with RTK. One part per million of a 4 km baseline is 4 mm, so the receiver noise floor on this field is about 2.4 cm.</p>
<p>The two terms are equal at 20 km, where 0.02 m and 1 ppm of 20,000 m both come to 2 cm. At 4 km the receiver alone spends 80 percent of the 3 cm budget, leaving 6 mm for whatever the inertial filter adds.</p>`,
      },
      {
        h2: 'At 1.5 m/s, course over ground is not heading',
        html: `<p>Horizontal velocity on the same page is 0.1 m/s (1σ). Divided by speed, that is the heading noise of a raw course solution: 0.1 / 1.5 = 0.067, or 3.8 degrees per epoch. At 0.5 m/s in a headland turn it becomes 11 degrees. Stopped, course over ground is undefined.</p>
<p>This is where RTK does not do what buyers expect. A 2 cm fix tells you where the antenna is, not where the nose points. The 0.2 degree heading on the MSU105 datasheet needs a 1 m dual-antenna baseline. The 0.5 degree figure is the single-antenna dynamic case, reachable only by filtering course against the gyro.</p>
<p>The gyro earns its place in the one regime the receiver cannot cover: low speed. If the platform works under 2 m/s or stops to work, the cheapest upgrade is a second antenna or a gyro that holds heading through the stop. A better receiver will not help.</p>`,
      },
      {
        h2: 'The 0.1 second between fixes',
        html: `<p>The inertial side outputs at up to 100 Hz, always faster than the receiver. The gap the receiver leaves is what the filter fills. At 10 Hz that gap is 0.1 s, and 0.1 m/s held for 0.1 s is 1 cm, below the RTK noise floor at 4 km. That is the real reason a MEMS unit can sit behind a centimeter receiver: fixes arrive ten times a second, so the gyro has little time to drift.</p>
<p>Change one number and it reverses. A 1 Hz receiver leaves a 1 s gap, and the same velocity error is 10 cm, three times the budget, before gyro bias enters. The first question in an RTK INS selection is the receiver rate and the aiding rate, not the gyro grade.</p>`,
      },
      {
        h2: 'The 25 second outage: which spec actually hurts',
        html: `<p>Back to the treeline. At 1.5 m/s the machine covers 37.5 m while the fix is gone. Two errors grow in that window, and they differ by a factor of fifty.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Error source</th>
      <th class="py-2 pr-3">How it grows</th>
      <th class="py-2 pr-3">25 s at 1.5 m/s</th>
      <th class="py-2 pr-3">Datasheet line</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Velocity held from the last fix</td>
      <td class="py-2 pr-3">0.1 m/s × time</td>
      <td class="py-2 pr-3">2.5 m</td>
      <td class="py-2 pr-3">Horizontal velocity 0.1 m/s</td>
    </tr>
    <tr class="border-b border-gray-200">
      <td class="py-2 pr-3">Heading drift</td>
      <td class="py-2 pr-3">10 °/h × time, then × distance</td>
      <td class="py-2 pr-3">4.5 cm</td>
      <td class="py-2 pr-3">Bias stability ≤10 °/h</td>
    </tr>
    <tr>
      <td class="py-2 pr-3">RTK noise floor</td>
      <td class="py-2 pr-3">0.02 m + 1 ppm × baseline</td>
      <td class="py-2 pr-3">2.4 cm</td>
      <td class="py-2 pr-3">Integrated horizontal position</td>
    </tr>
  </tbody>
</table>
<p>Velocity dominates. Holding the last fix at 0.1 m/s for 25 s puts 2.5 m on the map, about 80 times the tolerance. Gyro drift is the smaller number: 10 °/h for 25 s is 0.069 degrees, and over 37.5 m that bends the track by 4.5 cm. At walking pace a bad gyro is not what ruins the row. The velocity spec is.</p>
<p>Gyro drift still matters. It does not stop when the fix returns: the filter has to pull heading back, and until it does, every metre travelled carries the same angular error. On a faster platform the same 25 s also covers more ground. At 20 m/s it is 500 m, and 0.069 degrees becomes 0.6 m.</p>
<p>Vendors publish this as a single line. Match it against your route. The <a href="/products/lkf-msi300/" class="text-blue-700 underline">LKF-MSI300</a> grades quote 3, 5, 8 and 10 m of pure inertial error per 60 s after signal loss, against bias stabilities of 0.1, 0.3, 2 and 3 °/h. Bias stability alone will not tell you which grade survives the treeline.</p>`,
      },
      {
        h2: 'Four questions that settle the grade',
        html: `<p>Four questions settle it faster than a sample unit.</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Receiver and aiding rate.</strong> 10 Hz against 1 Hz changes the IMU burden tenfold, and no gyro spec compensates for a 1 s gap.</li>
<li><strong>Longest outage on the route.</strong> The average is irrelevant. One 25 s shadow under trees is the design case.</li>
<li><strong>Speed profile.</strong> Under 2 m/s, heading has to come from a dual antenna or a gyro.</li>
<li><strong>Size, power, temperature.</strong> MSU105 fits 41.5 × 35.5 × 9.5 mm, under 30 g, 0.5 W, 3 s start-up. MSI300 takes 87 × 72 × 56 mm, 370 g, 9 to 36 V, and adds 0.5 degree north seeking at the top grade.</li>
</ul>
<p>Bandwidth, shock and temperature range decide whether the unit survives the machine, rarely whether it navigates. The <a href="/products/inertial-navigation-systems/" class="text-blue-700 underline">INS and GNSS navigation</a> range covers the grades between these two.</p>`,
      },
      {
        h2: 'What to send us',
        html: `<p>If you are sizing an RTK/INS build, the useful input is not a target accuracy. It is the fix rate, the longest expected outage and the speed range. Send those three and we will tell you which grade covers them, including the case where none does.</p>`,
      },
    ],
    faq: [
      {
        q: 'Does a 2 cm RTK fix make the IMU optional?',
        a: 'No. The fix bounds position ten times a second, but it does not say which way the chassis points when the machine is slow, and it says nothing about the gyro bias that resumes acting the moment the fix drops. The receiver and the inertial unit answer different questions.',
      },
      {
        q: 'Is a 1 Hz RTK receiver enough for centimeter work?',
        a: 'With a 0.1 m/s velocity error, one second between fixes is 10 cm of drift, more than three times a 3 cm tolerance. For centimeter work the receiver and the aiding filter should run at 5 to 10 Hz.',
      },
      {
        q: 'How long a baseline before the 1 ppm term matters?',
        a: 'It equals the fixed 0.02 m term at 20 km, so on a 4 km baseline it contributes 4 mm. The practical limit usually arrives earlier, from how well the atmosphere over the baseline is modelled.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'Micro MEMS integrated navigation system' },
      { model: 'LKF-MSI300', href: '/products/lkf-msi300/', caption: 'MEMS GNSS/INS with north seeking' },
    ],
    relatedCategory: { name: 'INS / GNSS Navigation', href: '/products/inertial-navigation-systems/' },
  },

  {
    slug: 'thin-pm-fiber-technology',
    title: '135 μm Polarization-Maintaining Fiber: Why Thin PM Fiber Changed FOG Coil Design',
    description:
      'Cutting the coating from 165 to 135 μm does not make a coil lighter inside the same housing. It lets that housing hold 49 percent more fiber, which raises the Sagnac phase behind the same detector.',
    date: '2026-10-28',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'The 40 μm that decides whether the coil fits',
        html: `<p>A two-axis gimbal for a 6 kg EO payload on a 25 kg fixed-wing aircraft has about 74 mm of drum behind the optics. The coil, the MIOC, the source and a 2 mm mu-metal shield sit inside it. A 55 mm coil, plus shield, leaves 7 mm per side for the wall and the harness.</p>
<p>That is the argument for thin <a href="/products/lkf-pm-coil-winding/" class="text-blue-700 underline">polarization-maintaining fiber</a>, and it has nothing to do with a datasheet adjective. The product page gives the reduction as 165 μm to 135 μm, made with a thinner coating. The fiber sold for winding is listed as PM 1310_80/135: 80 μm cladding inside a 135 μm coating, against 125 μm cladding in the standard build. Both the glass and the coating shrank, and the glass is where the strength and the mass live.</p>
<p>Length in a fixed window scales with 1/d², so 165 to 135 μm is a factor of 1.49. The same coil cross-section holds 49 percent more fiber. At equal length it weighs 42 percent less, 11 g against 19 g per 500 m, at 2.2 g/cm³ for silica and 1.2 for the acrylic coating.</p>`,
      },
      {
        h2: 'What the FC60 window actually holds',
        html: `<p>The <a href="/products/lkf-fc/" class="text-blue-700 underline">LKF-FC60</a> coil is 39 mm inside, 55 mm outside, 8.5 mm tall. That is an 8 mm radial build and a 68 mm² winding window. At the 47 mm mean diameter, one turn is 148 mm long.</p>
<p>Hexagonal packing puts 0.907 of the window into fiber, so it takes 9,100 mm³. Divided by each fiber cross-section, the ceiling appears:</p>
<ul class="list-disc pl-6 space-y-2">
<li>135 μm, 0.0143 mm²: 636 m</li>
<li>165 μm, 0.0214 mm²: 426 m</li>
<li>245 μm, 0.0471 mm²: 193 m</li>
</ul>
<p>The catalogue's 500 m is 79 percent of that, a sensible fill for a wound coil. In 165 μm the same bobbin stops at 426 m, and the standard 125/245 build stops at 193 m. The diameter reduction is not a refinement on top of a working design. It is what makes a 55 mm coil carry 500 m.</p>`,
      },
      {
        h2: 'What one extra turn is worth in phase',
        html: `<p>Sagnac phase for a coil of length L and diameter D is 2πLDΩ/λc. For 500 m at 47 mm and 1310 nm the geometry term is 0.376 s. One degree per hour is 4.85 × 10⁻⁶ rad/s, so the phase is 1.82 µrad. At the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> C grade's 0.05 °/h it is 0.091 µrad.</p>
<p>Put a size on that. 0.1 µrad is a 1 mm edge seen at 10 km. A photodiode behind a 500 m coil resolves a phase shift of that order while the same coil is being shaken at 4.2 g. More turns means more phase for the same rate, which is what the 49 percent buys: signal up, without touching the source, the detector or the loop bandwidth.</p>`,
      },
      {
        h2: 'Three numbers that get worse as the coating thins',
        html: `<p>The trade is not free. The cost lands where a datasheet does not put it.</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Proof load.</strong> 100 kpsi is 689 MPa. On 125 μm cladding that is 8.5 N, about 860 g. On 80 μm cladding it is 3.5 N, about 354 g: 41 percent of the glass carries 41 percent of the load.</li>
<li><strong>Winding tension margin.</strong> RH04 and RH16 run 5 to 50 g; the RH16A starts at 3 g, at ±0.5 g on a 20 r/min spindle. A 50 g setpoint is 5.8 percent of the proof load on 125 μm and 14 percent on 80 μm. At 3 g, ±0.5 g is 17 percent of the value.</li>
<li><strong>Thermal path.</strong> The coating is 27.5 μm per side at 135 μm overall with 80 μm cladding, against 60 μm on the 125/245 build. Acrylic conducts at roughly 0.2 W/m·K against 1.4 for silica, so the coating dominates the radial resistance. Halving its thickness halves that term, and the temperature model from the old coil does not transfer.</li>
</ul>`,
      },
      {
        h2: 'Crosstalk and loss over the length you gained',
        html: `<p>Thin fiber buys length, and length costs polarization purity. The <a href="/products/fiber-optic/" class="text-blue-700 underline">winding fiber</a> is specified at ≤-30 dB/100 m crosstalk, which is 0.1 percent of the power in the wrong axis per 100 m, and it accumulates linearly. Attenuation is ≤0.6 dB/km at 1310 nm, so 500 m costs 0.3 dB each way and 0.6 dB round trip.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-3">Coil</th>
      <th class="py-2 pr-3">Fiber length</th>
      <th class="py-2 pr-3">Extinction ratio</th>
      <th class="py-2 pr-3">Insertion loss</th>
      <th class="py-2">-30 dB/100 m accumulated</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-3">FC60</td><td class="py-2 pr-3">500 ± 10 m</td><td class="py-2 pr-3">≥20 dB</td><td class="py-2 pr-3">≤0.4 dB</td><td class="py-2">-23.0 dB</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-3">FC98</td><td class="py-2 pr-3">1,460 ± 10 m</td><td class="py-2 pr-3">≥20 dB</td><td class="py-2 pr-3">≤0.7 dB</td><td class="py-2">-18.4 dB</td></tr>
    <tr><td class="py-2 pr-3">FC120</td><td class="py-2 pr-3">2,220 ± 10 m</td><td class="py-2 pr-3">≥18 dB</td><td class="py-2 pr-3">≤1.5 dB</td><td class="py-2">-16.5 dB</td></tr>
  </tbody>
</table>
<p>Read the last column against the third. Every spec sits one to three dB inside what the fiber's worst case allows, and the requirement loosens as the coil grows, from ≥20 dB at 500 m to ≥18 dB at 2,220 m. A flat ≥20 dB on the long coil would reject good product, because two kilometres of fiber at the -30 dB/100 m limit cannot reach it. So the range quotes extinction ratio per coil, not per fiber.</p>`,
      },
      {
        h2: 'What to put on the purchase order',
        html: `<p>Four lines decide whether the coil you receive matches the one you designed.</p>
<ul class="list-disc pl-6 space-y-2">
<li>Cladding and coating separately: 80/135, not "135 μm PM". A quote for 135 μm can mean 125 μm cladding under a tight coating, and that changes the proof load by 2.4 times.</li>
<li>Crosstalk in dB per 100 m, with the length and the test method named. A dB/4 m figure does not extrapolate to 2 km.</li>
<li>Proof test level against the tension you actually run. 100 kpsi is a screening number, not a winding recommendation.</li>
<li>Beat length, 2.5 to 4.0 mm at 1310 nm here, which is a modal birefringence of 3.3 to 5.2 × 10⁻⁴. A wide window means a looser preform and more turn-to-turn variation.</li>
</ul>
<p>Send the bobbin dimensions, the length you need and the tension you run. We will tell you whether 135 μm covers it or the tooling has to change.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can we wind 500 m of standard 125/245 PM into an FC60 bobbin?',
        a: 'No. 500 m of 245 μm fiber needs 176 mm² of winding window and the FC60 has 68 mm². You would need a 20 mm radial build, which puts the outside diameter near 80 mm. The same bobbin holds about 193 m of the thick fiber, enough for a coarse rate sensor and not for a 0.1 °/h coil.',
      },
      {
        q: 'Does thinner fiber lower the gyro noise floor on its own?',
        a: 'It raises the phase a given rate produces, because more length means more phase. What happens to the noise depends on the rest of the optical path. At ≤0.6 dB/km, 500 m costs 0.3 dB one way and 0.6 dB round trip, and the power returning to the detector sets the shot noise. With the same source and detector, the extra phase arrives with extra loss and the gain is smaller than the 49 percent suggests.',
      },
      {
        q: 'Can we second-source 80/135 fiber to the same drawing?',
        a: 'You can specify it, but qualify three things first: the proof test level, the crosstalk at 100 m with the test method named, and the coating diameter tolerance. A 5 μm change in coating diameter takes the layer count in an 8 mm build from 59 to 57, which changes the winding program, not just the fit.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-PM', href: '/products/lkf-pm-coil-winding/', caption: 'Panda PM fiber for winding, 80/135 build, ≤-30 dB/100 m crosstalk' },
      { model: 'LKF-FC', href: '/products/lkf-fc/', caption: 'PM fiber coils, 500 to 2,220 m, ≥18 to ≥24 dB extinction ratio' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, ≤0.20/0.10/0.05 °/h in a 60 × 60 × 30 mm case' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'vibration-effects-on-imu',
    title: 'IMU Vibration: How Rectification and Mounting Errors Reach Your Output',
    description:
      'A 4.2 g sweep proves the unit survives the shaker. It says nothing about what the gyro reports while shaking. Three mechanisms turn vibration into heading error, and plain arithmetic tells you which one dominates your budget.',
    date: '2026-10-27',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'What the vibration row actually certifies',
        html: `<p><strong>IMU vibration specs are qualification numbers, not performance numbers.</strong> A row reading "4.2 g, 20–2000 Hz" says the unit survives a swept sine without damage or calibration shift. It does not say what the gyro reports while the shaker runs.</p>
<p>Displacement falls with the square of frequency, so the same 4.2 g is 2.6 mm at 20 Hz (d = a/(2πf)²) and 0.26 µm at 2 kHz. The bottom of the sweep loads the bracket and the cable; the top loads potting, solder joints and the coil bond.</p>
<p>A heading budget needs a fourth column the sweep never fills: bias shift while vibrating. On the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> the row stops at the sweep; one unit in the <a href="/products/imu/" class="text-blue-700 underline">MEMS IMU range</a> publishes it, ≤10 °/h at 20–2000 Hz and 6.06 g RMS, against ≤5 °/h at rest. The vibration term is twice the stability figure, and that ratio is what moves a heading budget.</p>`,
      },
      {
        h2: 'Four units, three missing numbers',
        html: `<p>Four units from the range, with the bias-shift figure beside the sweep:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Unit</th>
      <th class="py-2 pr-4 font-semibold">Vibration row</th>
      <th class="py-2 pr-4 font-semibold">Bias shift while vibrating</th>
      <th class="py-2 pr-4 font-semibold">Bias stability at rest</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-FS60, FOG</td><td class="py-2 pr-4">4.2 g, 20–2000 Hz sweep</td><td class="py-2 pr-4">not published</td><td class="py-2 pr-4">≤0.20 / 0.10 / 0.05 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-MSN300, MEMS north finder</td><td class="py-2 pr-4">6.06 g RMS, 20–2000 Hz</td><td class="py-2 pr-4">not published</td><td class="py-2 pr-4">≤0.1 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-MSU105, MEMS GNSS/INS</td><td class="py-2 pr-4">4.08 g RMS, 20–2000 Hz</td><td class="py-2 pr-4">not published</td><td class="py-2 pr-4">≤10 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-MSU206, MEMS IMU</td><td class="py-2 pr-4">6.06 g RMS, 20–2000 Hz</td><td class="py-2 pr-4">≤10 °/h</td><td class="py-2 pr-4">≤5 °/h</td></tr>
  </tbody>
</table>
<p>Only one row can be checked against its own resting figure, and the check is unflattering: 10 °/h shaking, 5 °/h still. When a supplier will not fill that column, ask for the test. One hour static, one hour on the shaker at your profile, Allan deviation of both. The gap between the curves is the missing term.</p>`,
      },
      {
        h2: 'Where a squared term comes from',
        html: `<p>A MEMS sensor works through a proof mass on a spring, and no spring is perfectly linear. A second-order term in the restoring force makes the response to a sine pick up a constant offset proportional to the square of amplitude. It keeps one sign, so averaging will not remove it: vibration rectification behaves like a bias, not like noise.</p>
<p>Worked example, not a specification: a second-order coefficient of 50 µg/g² at 2 g RMS gives 50 × 4 = 200 µg, or 0.00196 m/s². Held 60 s without GNSS, that integrates to 0.12 m/s and 3.5 m of position error. Nothing broke; the sensor did what its nonlinearity told it to do.</p>
<p>A FOG carries no proof mass, so there is no spring to rectify. Its vibration paths run through the coil: a thermal gradient across the winding, acoustic pressure on the fiber, stress changing the polarization state. Those errors track temperature and sound rather than g², which helps when you chase a wander that only shows up at one engine speed.</p>`,
      },
      {
        h2: 'A survey pod under a 2,400 rpm propeller',
        html: `<p>Take a light aircraft on a mapping line: engine at 2,400 rpm, four-blade propeller. Blade-pass is 2,400 / 60 × 4 = 160 Hz, with harmonics at 320 and 480 Hz.</p>
<p>At 160 Hz a 4.2 g sine moves the case 41 µm. If the pod bracket's first mode lands between 100 and 300 Hz, and plenty do, a Q of 8 to 10 multiplies that input by the same factor: 30 to 40 g at the sensor feet, from 4.2 g at the airframe. The shaker test passed at 4.2 g; the installation hands the sensor an order of magnitude more.</p>
<p>Two things follow. A quadratic term does not stay at 10 °/h when the input rises from 6 g to 30 g; it climbs twenty-five fold, to roughly 250 °/h. And sampling folds what the loop cannot reject: at a 100 Hz update, a 160 Hz tone appears at 40 Hz and a 200 Hz tone at DC, both inside the band where the loop believes it sees real motion.</p>`,
      },
      {
        h2: 'Mounting rules that survive the airframe',
        html: `<p>IMU mounting decides most of the amplification, and none of it appears in a datasheet.</p>
<ul class="list-disc pl-6 space-y-2">
<li>Measure the bracket's first mode with a tap test. Ten minutes settles arguments drawings cannot.</li>
<li>Keep that mode off the blade-pass harmonics. If it cannot go above them, put it below the loop crossover, where the loop can reject it.</li>
<li>Treat an isolator as a new mode, not a cure. One millimetre of static deflection resonates at 15.8 Hz, 0.1 mm at 49.8 Hz. Pick the one outside your loop bandwidth; a rocking isolator reads as attitude error.</li>
<li>Machine three pads and bolt to all three. Every added shim is a spring in series with the one you paid for.</li>
<li>Clamp the harness to structure, not to the connector shell. A free-hanging cable is a vibration path with no damping.</li>
</ul>`,
      },
      {
        h2: 'Where the error budget actually sits',
        html: `<p>Compare the terms already in hand before buying a quieter sensor. The LKF-FS60 holds ≤0.20, 0.10 and 0.05 °/h at room temperature across its three grades, and ≤1, 0.5 and 0.3 °/h full-temperature bias repeatability: a factor of five to six before the vehicle moves. The MEMS gap is wider, 60 against 5 °/h on the MSU206, 360 against 10 °/h on the MSU105.</p>
<p>So the work order is not the datasheet order. Full-temperature compensation first, because it is the largest term. Bracket stiffness second, because amplification is multiplicative and cheap to remove. Isolation third. Sensor grade last, the only item priced per unit. A 0.05 °/h gyro drifts three arcmin in an hour; a 10 °/h unit drifts ten degrees. Nobody fixes a bracket ringing at 180 Hz by buying the 0.05 °/h unit.</p>
<p>Where drift is the binding constraint, the <a href="/products/fog-gyroscopes/" class="text-blue-700 underline">FOG range</a> runs from 0.20 °/h down to 0.05 °/h in one 60 × 60 × 30 mm housing weighing 150 g.</p>
<p>Send the vibration profile, the mounting drawing and the heading budget. Those three settle the grade faster than a datasheet.</p>`,
      },
    ],
    faq: [
      {
        q: 'Our IMU passed 6 g RMS random. Why does heading still wander on the vehicle?',
        a: 'Because the test runs on a shaker through a fixture built to pass the profile, and your bracket is not that fixture. A first mode between 100 and 300 Hz with a Q of 8 to 10 turns a 4 g input into 30 to 40 g at the sensor. Add the figure most datasheets omit, the bias shift while vibrating, and the two effects multiply. Re-run the qualification with the unit on the real bracket if you want a number you can design against.',
      },
      {
        q: 'Should I isolate a FOG the same way as a MEMS IMU?',
        a: 'Usually not. A FOG has no proof mass, so the rectification term that dominates MEMS does not exist; the coil reacts to thermal gradients, acoustic pressure and mechanical stress. Isolators bring their own trouble: a low-frequency mode plus a rocking mode that the control loop reads as attitude error. Stiffen the bracket first. If you must isolate, put the mount mode outside the loop bandwidth and check that the sensor cannot rotate under sustained acceleration.',
      },
      {
        q: 'Is vibration a bias error or a scale factor error?',
        a: 'Both, and they need separate tests. Rectification is a bias: one sign, integrating into heading drift, invisible in a short static run. Angular vibration near the loop frequency produces a scale-factor-like error, and on a two-axis platform, coning. The datasheet scale factor nonlinearity, 50 ppm on the FS60 C grade, is a static figure and covers neither.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, ≤0.20/0.10/0.05 °/h, 4.2 g 20–2000 Hz sweep' },
    ],
    relatedCategory: { name: 'Fiber Optic Gyroscopes', href: '/products/fog-gyroscopes/' },
  },
  {
    slug: 'ins-vs-imu-difference',
    title: 'IMU vs INS: What Is the Difference and Which Do You Need?',
    description:
      'An IMU reports angular rate and specific force in the body frame. An INS adds the mechanization and the GNSS updates that turn those signals into attitude, velocity and position. The output rows tell you which one is in the box, and the outage length tells you which grade you need.',
    date: '2026-10-26',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'The difference is a software boundary',
        html: `<p><strong>The IMU vs INS difference is a software boundary, not a hardware one.</strong> An inertial measurement unit holds gyroscopes and accelerometers and reports angular rate and specific force in its own body frame. An inertial navigation system takes those same signals, runs strapdown mechanization and a Kalman filter over them, adds GNSS or odometer updates to keep the answer honest, and outputs attitude, velocity and position in a navigation frame.</p>
<p>Where that line falls decides who owns the error. Buy the IMU and your software owns the integration, the frame conventions, the lever arm to the antenna and the bias estimate. Buy the INS and the supplier's firmware owns them. Paying for that is worth it when their firmware is better than what you would write, or when writing it is not your job.</p>
<p>Two questions settle most cases before you open a datasheet:</p>
<ul class="list-disc pl-6 space-y-2">
<li>Does it quote a <strong>position</strong> output? No position row means no navigation solution, whatever the name on the cover.</li>
<li>How many seconds per mission pass without GNSS? That number sets the grade you need, not the accuracy class.</li>
</ul>`,
      },
      {
        h2: 'Four output levels, and the work each one leaves you',
        html: `<p>Units sold as INS differ in what they actually output. Sorting by output level is faster than sorting by accuracy, because each level moves work from your side of the table to the supplier's.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Output</th>
      <th class="py-2 pr-4 font-semibold">What the box does</th>
      <th class="py-2 pr-4 font-semibold">What you still supply</th>
      <th class="py-2 pr-4 font-semibold">Figure from our datasheets</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Rate and acceleration</td><td class="py-2 pr-4">Sensing, calibration, thermal compensation</td><td class="py-2 pr-4">Mechanization, gravity model, timing, bias estimation</td><td class="py-2 pr-4">LKF-MSU203: ±500 °/s, ≥200 Hz</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Attitude and heading</td><td class="py-2 pr-4">Sensor fusion, initial alignment</td><td class="py-2 pr-4">Position, plus a heading source at start-up</td><td class="py-2 pr-4">LKF-MSI105: 0.2° at 1 m baseline</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Velocity as well</td><td class="py-2 pr-4">Mechanization with aiding</td><td class="py-2 pr-4">Lever arm and time synchronization</td><td class="py-2 pr-4">LKF-MSU105: 0.1 m/s horizontal</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Position as well</td><td class="py-2 pr-4">Full GNSS/INS filter</td><td class="py-2 pr-4">Trust, and a way to verify it</td><td class="py-2 pr-4">LKF-MSU105: 3 m single point, 0.02 m + 1 ppm RTK</td></tr>
  </tbody>
</table>`,
      },
      {
        h2: 'A 1.4 km tunnel at 50 km/h',
        html: `<p>A mobile mapping van is running a road-asset inventory on a mountain highway. It enters a 1.4 km tunnel at 50 km/h and leaves 100 s later. No sky for the whole 100 s, and the deliverable needs asset positions inside 0.3 m.</p>
<p>The sensors do not stop working. Cameras and lidar do not need satellites. What stops is the correction, and from the portal onward the trajectory is carried by inertial data plus whatever the filter learned before the entrance.</p>
<p>Take the datasheet bias at face value, ≤10 °/h, and hold it constant. Heading at the exit is off by 10 × 100/3600 = 0.28°. Lateral position follows from integrating that heading error: 13.9 m/s × 4.85 × 10⁻⁵ rad/s × 100²/2 ≈ 3.4 m. Eleven times the budget, at the tunnel mouth.</p>
<p>Now give the filter five minutes of good RTK before the entrance. If it has pulled the residual bias down to 1 °/h, the same 100 s produces 0.34 m. Same unit, same tunnel, a tenth of the error.</p>`,
      },
      {
        h2: 'Why the datasheet number is not the drift you get',
        html: `<p>Two integrators running the same unit will not report the same drift, because bias stability describes the sensor and not the system.</p>
<p>Feed-forward integration treats the number as truth: 10 °/h goes into the equation and stays there. A closed loop does something else. Each GNSS update brings a velocity and position measurement, the filter compares them with the propagated state, and the residual is assigned to attitude, gyro bias and accelerometer bias. What comes back is an estimate of the unit in front of you, at its actual temperature, rather than a limit from a test sheet.</p>
<p>The random part is the smaller term. At 0.3 °/√h angle random walk, 100 s contributes 0.3 × √(100/3600) = 0.05°, small beside the bias.</p>
<p>The accelerometer channel is harsher. A zero offset of ≤5 mg is 0.049 m/s²; unaided over 100 s that is 4.9 m/s of velocity and 245 m of position. This is the actual reason aided systems exist. A minute of open-loop integration does not end well at any grade.</p>`,
      },
      {
        h2: 'Same gyro core, different firmware',
        html: `<p>Two units can share a sensor core and still be different products, because the difference sits in the filter and in what the connector carries.</p>
<p>The <a href="/products/lkf-msi105/" class="text-blue-700 underline">LKF-MSI105</a> quotes ≤10 °/h bias stability at 10 s smoothing, ≤3 °/h Allan deviation, ≤0.3 °/√h angle random walk, ±300 °/s, ±16 g, ≤100 ppm scale factor nonlinearity, ≤0.001 rad cross-coupling and a ≥100 Hz band, with integrated heading of 0.2° on a 1 m dual-antenna baseline and 0.5° on a single antenna while moving.</p>
<p>The <a href="/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105</a> carries the same gyro and accelerometer figures and adds the position line: 3 m single point, 0.02 m + 1 ppm under RTK, 0.1 m/s horizontal velocity. It runs on 5 V at ≤0.5 W, starts in ≤3 s, updates at 100 Hz and measures 41.5 × 35.5 × 9.5 mm.</p>
<p>Then read the temperature row, the one buyers skip. Both units quote a full-temperature zero offset of ≤360 °/h. That is 36 times the 10 °/h at constant temperature, and it is roughly what the first minute after a cold start looks like before the filter converges.</p>`,
      },
      {
        h2: 'What to put in the RFQ',
        html: `<p>Suppliers answer the question you ask. These five lines get an answer you can compare:</p>
<ul class="list-disc pl-6 space-y-2">
<li>Platform and speed range, so dynamics and lever arm are known.</li>
<li>Longest GNSS outage in seconds, and what the vehicle does at each end of it.</li>
<li>Position budget in metres at the <em>end</em> of that outage.</li>
<li>Update rate and interface the machine controller expects.</li>
<li>Operating temperature range, and whether the calibration covers all of it.</li>
</ul>
<p>Browse the <a href="/products/imu/" class="text-blue-700 underline">IMU and north seeker range</a> for sensor-level units, or the <a href="/products/inertial-navigation-systems/" class="text-blue-700 underline">INS / GNSS systems</a> when you want the trajectory out of the box. Send those five lines and the grade follows from arithmetic rather than from a product name.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I build an INS around a raw IMU myself?',
        a: 'Yes, and plenty of teams do. The mechanization is a page of equations. The work sits around it: time synchronization to the receiver inside a millisecond, the lever arm between antenna phase centre and sensor, a gravity model matched to latitude, and a filter that estimates bias instead of trusting it. Budget months, and keep an independent reference trajectory so the result can be proven rather than asserted.',
      },
      {
        q: 'Does an INS still give me raw sensor data?',
        a: 'Often yes, but the detail lives in the message definition rather than the brochure. The LKF-MSU105 outputs at 100 Hz; ask for the protocol document before you buy. If you want to run a parallel filter of your own, the raw rates have to be in the stream.',
      },
      {
        q: 'If GNSS is always available, do I need the INS at all?',
        a: 'Usually not. With RTK at 0.02 m + 1 ppm and 0.2° heading from a 1 m dual-antenna baseline, a MEMS unit answers most machine-control and mapping questions. The higher grade buys the minutes when the sky disappears, so size it on the outage and not on the good days.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'MEMS GNSS/INS, position 0.02 m + 1 ppm RTK, ≤0.5 W' },
      { model: 'LKF-MSI105', href: '/products/lkf-msi105/', caption: 'MEMS INS, 10 °/h bias stability, 0.2° heading' },
    ],
    relatedCategory: { name: 'INS / GNSS Navigation', href: '/products/inertial-navigation-systems/' },
  },
  {
    slug: 'gyrocompass-vs-magnetic-compass',
    title: 'Gyrocompass vs Magnetic Compass: Which One Actually Gives True North?',
    description:
      'A magnetic compass reads the horizontal component of Earth\'s field and inherits every steel object within a few metres. A gyrocompass reads Earth\'s rotation and inherits nothing. Where each one fails, with the numbers that decide it.',
    date: '2026-10-25',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'The answer in one paragraph',
        html: `<p><strong>The gyrocompass vs magnetic compass choice comes down to what each instrument is allowed to measure.</strong> A magnetic compass points at magnetic north — a drifting reference that bends around anything ferrous. A gyrocompass points at true north by measuring Earth's rotation, and steel does not touch it. The magnetic sensor is small, cheap and continuous; the gyro wants latitude and a still platform, and bills you in size and power.</p>
<p>Three questions settle most cases:</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Is a long lever arm multiplying the error?</strong> One degree at 30 m is 0.52 m.</li>
<li><strong>Is there steel or DC current near the sensor?</strong> Then the field it reads is no longer Earth's.</li>
<li><strong>Can the platform hold still?</strong> If it can, a north finder gives absolute azimuth with no model.</li>
</ul>`,
      },
      {
        h2: 'What each sensor is actually measuring',
        html: `<p>A magnetic compass measures the horizontal component H of the geomagnetic field, roughly 20 to 50 µT at mid-latitudes. Resolving 1° of heading means resolving H·sin(1°) — about 0.35 µT at H = 20 µT. That is a very small field.</p>
<p>A gyrocompass measures Earth's rotation: 15.041 °/h about the polar axis, of which the component about local vertical is 15.041·cos(latitude). At 30° latitude, 13.0 °/h. At 60°, 7.5 °/h. A level gyro senses that rate and solves for the azimuth at which it peaks.</p>
<p>One signal is large but corrupted by everything nearby; the other is tiny but comes from the planet alone.</p>`,
      },
      {
        h2: 'A survey launch 20 m off a steel sheet-pile quay',
        html: `<p>Picture a hydrographic launch running a line 20 m off a steel sheet-pile quay, multibeam sounding in 25 to 30 m of water. The hull, the A-frame and the crane stowed aft are steel too.</p>
<p>Every sounding 30 m from the transducer sits on a 30 m lever arm: 1° of heading error moves it 0.52 m across track. Survey specs ask for better, so heading must hold to a few tenths of a degree — while the compass reads a field the quay and the hull have rewritten.</p>
<p>Declination correction does not help: the error changes as the launch moves along the wall and inverts on the return line.</p>
<p>What works: hold station once, let a <a href="/products/lkf-msn300/" class="text-blue-700 underline">gyroscopic north finder</a> measure true north against Earth's rotation, then carry that azimuth down the line. The magnetic sensor stays useful between fixes; it stops being the source of truth.</p>`,
      },
      {
        h2: 'The latitude penalty, in one table',
        html: `<p>The signal scales with cos(latitude), so heading error scales with its reciprocal, sec(latitude). Hence specs written as "≤1 × secL" rather than one flat number: the same hardware is twice as good at the equator as at 60°.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Latitude</th>
      <th class="py-2 pr-4 font-semibold">Horizontal component (°/h)</th>
      <th class="py-2 pr-4 font-semibold">sec(L)</th>
      <th class="py-2 pr-4 font-semibold">MSN300, ≤1 × secL (°)</th>
      <th class="py-2 pr-4 font-semibold">MSN302, ≤0.5 × secL (°)</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">0°</td><td class="py-2 pr-4">15.0</td><td class="py-2 pr-4">1.00</td><td class="py-2 pr-4">1.0</td><td class="py-2 pr-4">0.5</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">30°</td><td class="py-2 pr-4">13.0</td><td class="py-2 pr-4">1.15</td><td class="py-2 pr-4">1.2</td><td class="py-2 pr-4">0.6</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">45°</td><td class="py-2 pr-4">10.6</td><td class="py-2 pr-4">1.41</td><td class="py-2 pr-4">1.4</td><td class="py-2 pr-4">0.7</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">60°</td><td class="py-2 pr-4">7.5</td><td class="py-2 pr-4">2.00</td><td class="py-2 pr-4">2.0</td><td class="py-2 pr-4">1.0</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">70°</td><td class="py-2 pr-4">5.1</td><td class="py-2 pr-4">2.92</td><td class="py-2 pr-4">2.9</td><td class="py-2 pr-4">1.5</td></tr>
  </tbody>
</table>
<p>A north-seeking spec without secL is incomplete: a unit specified at 30° N does easier work there than at 60°.</p>`,
      },
      {
        h2: 'Declination drifts, and deviation breaks it',
        html: `<p>Magnetic north is not fixed. Declination — the angle between magnetic and true north — varies with position and changes as the core field moves. It sits near zero along the agonic line and passes 20° in parts of Canada, Alaska and southern Africa; in most places it moves a fraction of a degree per year. A correction is a lookup, and its error lands straight in heading: 5° of model error is 5° of heading error.</p>
<p>Deviation is worse, because the platform makes it. A steel hull, a gun barrel or a loaded flatbed produces a field at the sensor comparable to Earth's horizontal component, and uncompensated deviation can reach tens of degrees. Swinging the compass calibrates one configuration only — move the crane or change the cargo and the calibration describes a platform that no longer exists.</p>
<p>DC current hides from static surveys. Ampere's law puts 2 µT at 1 m from a 10 A cable; against the 0.35 µT that one degree costs, 2 A at a metre is already about a degree of error. None of that reaches a gyro, whose input is a rotation rate rather than a field.</p>`,
      },
      {
        h2: 'What the gyro costs you',
        html: `<p>The <a href="/products/lkf-msn300/" class="text-blue-700 underline">LKF-MSN300</a> covers 1 × secL at 0.1 °/h bias stability and 0.01 °/√h angle random walk, in a Φ31.8 × 85 mm housing at 145 g that draws under 2 W from 5 to 12 V, measures ±200 °/s, updates at 200 Hz, runs -40 to +120 °C and takes 500 g / 1 ms shock. The LKF-MSN302 reaches 0.5 × secL and 0.05° attitude in 47 × 47 × 35.5 mm at 100 g.</p>
<p>That is the bill: size, power, and the need to be still while measuring. The constraint datasheets leave out is that a static north finder produces azimuth, not continuous heading. Once the platform moves, a gyro triad or an inertial solution has to propagate it. A north finder starts a heading solution; it is not the whole of one.</p>`,
      },
      {
        h2: 'The architecture most systems converge on',
        html: `<p>In practice the two stop competing: the magnetic compass carries continuous heading cheaply, the gyro supplies absolute reference at start-up and after each disturbance, an inertial solution propagates between them.</p>
<p>An integrated unit does all three in one box. The <a href="/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105</a> pairs a MEMS gyro at ≤10 °/h bias stability and ≤0.3 °/√h ARW with GNSS: heading 0.2° on a 1 m dual-antenna baseline, 0.5° on a single antenna while moving, RTK position at 0.02 m + 1 ppm, in 41.5 × 35.5 × 9.5 mm at ≤0.5 W, with ≤3 s start-up and 100 Hz output.</p>
<p>If the platform never sees steel, never passes a DC cable and always has sky, magnetic plus dual-antenna GNSS is enough and the gyro is money you need not spend. The <a href="/products/imu/" class="text-blue-700 underline">IMU and north seeker range</a> lists both paths.</p>
<p>Send the platform, the heading budget and the worst magnetic environment it works in. The choice is arithmetic, not opinion.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I just add a declination correction and get true north from a magnetic compass?',
        a: 'In principle yes, and most systems do. The correction has two parts: declination, from a model that drifts, and deviation, from the platform itself. Declination error passes straight into heading — five degrees of model error is five degrees of heading error. Deviation changes whenever the platform configuration changes. A gyrocompass removes both by measuring rotation instead of field, and pays for it with a known-latitude requirement and a still platform during the measurement.',
      },
      {
        q: 'Does a north finder work better near the equator or near the poles?',
        a: 'Near the equator. The signal is 15.041 °/h × cos(latitude): 15.0 °/h at the equator, 13.0 at 30°, 7.5 at 60°. Accuracy scales the other way, as sec(latitude), which is why the spec reads 1 × secL rather than a flat figure. A magnetic compass degrades for a different reason — its horizontal field component falls toward the magnetic poles while the vertical component rises, so a compass gets both weaker and slower to settle.',
      },
      {
        q: 'How long does a MEMS north finder take, and can it run while moving?',
        a: 'A static north finder needs the platform still while it averages the rotation signal. Power-on to output is ≤2 s on the LKF-MSN300, but the measurement itself averages over a longer interval, and how long depends on the latitude and the accuracy you want. It cannot output continuous heading while the platform maneuvers; after the initial azimuth, either a gyro triad propagates it or an inertial solution does. If continuous heading from the first second is the requirement, an integrated GNSS/INS is the shorter path.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSN300', href: '/products/lkf-msn300/', caption: 'MEMS north finder, ≤1 × secL, 145 g' },
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'MEMS GNSS/INS, 0.2° heading, 41.5×35.5×9.5 mm' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },
  {
    slug: 'single-axis-vs-triaxis-gyro',
    title: 'Single-Axis vs Dual-Axis vs Tri-Axis Gyroscope: Which Configuration Do You Need?',
    description:
      'Axis count follows the rotations you must observe independently, not the ones the platform happens to have. Where one gyro plus two accelerometers is enough, where a second axis earns its place, and where a triad is the only option.',
    date: '2026-10-24',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'Count the degrees of freedom, not the axes on the shelf',
        html: `<p><strong>Choosing between a single-axis gyroscope, a dual-axis gyro and a triaxial gyro</strong> is not a question about the platform. It is a question about how many rotations you must observe independently, and how many of those gravity cannot answer.</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Add an axis when the rotation drives its own control loop.</strong></li>
<li><strong>Add an axis when accelerometers cannot resolve the tilt</strong> — under acceleration, or about the vertical, where gravity says nothing.</li>
<li><strong>Do not add an axis for a rotation gravity measures statically and nothing servos.</strong></li>
</ul>`,
      },
      {
        h2: 'The case that decides it: a shield TBM 400 m into a drive',
        html: `<p>A shielded tunnel boring machine 400 m into a drive, 30 m below grade. No GNSS down there, no sight line around a curve. The crew shoots a total station from the last stable point every 60 m or so; the computer holds the line in between.</p>
<p>The tolerance sets everything. On a ±50 mm lateral budget over 400 m the permitted heading error is 0.0072° — the arctangent of 0.05 over 400. At 0.1° the cutter head ends 0.70 m off line, fourteen times the budget, and no gyro holds that open loop: a 1 °/h unit moves a full degree in an hour. So the total station supplies truth and the gyro carries heading across those 60 m: 1 °/h over ten minutes is 0.17°, trimmed at the next shot.</p>
<p>The machine needs heading, pitch and roll. Pitch and roll come from two accelerometer axes, trustworthy because a TBM advances at centimeters per minute, leaving the tilt sensors free of linear acceleration. Heading is the one rotation gravity cannot supply: one gyro axis, mounted near vertical.</p>
<p>The accelerometers then do a second job. As the shield rolls under cutter-head torque reaction, the gyro's sensitive axis rolls with it and reads ω·cos(roll). At 3° that is 0.14% low; across 15° of heading change, about 0.02° of uncorrected error, or 0.14 m at 400 m — nearly three times the tolerance. Projecting the rate onto the vertical they already track removes it.</p>`,
      },
      {
        h2: 'One axis: where gravity covers the other two',
        html: `<p>Single-axis units go where the other two attitudes are static enough for accelerometers and no servo acts on them: machine guidance, crane slew, azimuth-only weapon stations.</p>
<p>The <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> sits in that slot: three grades at 0.20, 0.10 and 0.05 °/h bias stability (1σ, 10 s smoothing) with angle random walk of 0.02, 0.01 and 0.005 °/√h, in a 150±20 g, 60×60×30 mm housing.</p>
<p>One axis stops being enough when the platform tilts and accelerates at once. A single axis tilted 10° reads 1.5% low, and during acceleration the accelerometers that would have supplied the tilt read specific force instead of gravity. That is the boundary between one and two axes.</p>`,
      },
      {
        h2: 'Two axes: two loops, or one loop that tilts',
        html: `<p>A dual-axis gyro earns its place for one of two reasons: the payload has two servo axes that must each be stabilized on their own — an azimuth-over-elevation SatCom pedestal on a moving vessel — or the measured axis swings far enough that its tilt correction must come from a rate sensor, not an accelerometer.</p>
<p>The <a href="/products/lkf-f2x64/" class="text-blue-700 underline">LKF-F2X64</a> covers both: 1.0 or 0.5 °/hr bias stability (1σ, 10 s smoothing over a 2 h run), ±400 °/s and ≥200 Hz bandwidth.</p>
<p>For a pedestal, bandwidth is the number that matters: loop crossover has to sit well below the sensor band, or the loop amplifies sensor noise into the gimbal.</p>`,
      },
      {
        h2: 'Three axes: when the body is free in all three',
        html: `<p>A triaxial gyro is the answer when the body can rotate freely about all three axes and accelerates while it does. Airborne pods, UAV flight control and underwater vehicles share a condition: no static gravity reference, and maneuver corrupts the accelerometers exactly when attitude matters most.</p>
<p>The <a href="/products/lkf-f3g20/" class="text-blue-700 underline">LKF-F3G20</a> is specified at ≤1 °/h at fixed temperature (10 s smoothing) and, separately, ≤1 °/h under a 1 °C/min thermal ramp with 100 s smoothing. Read the second figure twice: a triad measures three axes through one housing, so a gradient across it shifts bias differently per axis — invisible to a fixed-temperature figure.</p>
<p>ARW is ≤0.1 °/√h, and the unit runs -45 to +70 °C at under 300 g in 52×51×52 mm.</p>`,
      },
      {
        h2: 'The three configurations side by side',
        html: `<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Specification</th>
      <th class="py-2 pr-4 font-semibold">LKF-FS60</th>
      <th class="py-2 pr-4 font-semibold">LKF-F2X64</th>
      <th class="py-2 pr-4 font-semibold">LKF-F3G20</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Axes</td><td class="py-2 pr-4">1</td><td class="py-2 pr-4">2</td><td class="py-2 pr-4">3</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Bias stability (°/h, 1σ, 10 s)</td><td class="py-2 pr-4">≤0.20 / 0.10 / 0.05</td><td class="py-2 pr-4">≤1.0 / 0.5</td><td class="py-2 pr-4">≤1</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Angle random walk (°/√h)</td><td class="py-2 pr-4">≤0.02 / 0.01 / 0.005</td><td class="py-2 pr-4">Not quoted</td><td class="py-2 pr-4">≤0.1</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Dynamic range</td><td class="py-2 pr-4">±500 °/s</td><td class="py-2 pr-4">±400 °/s</td><td class="py-2 pr-4">±500 °/s</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Bandwidth</td><td class="py-2 pr-4">Not quoted</td><td class="py-2 pr-4">≥200 Hz</td><td class="py-2 pr-4">≥200 Hz</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Operating temperature</td><td class="py-2 pr-4">-40 to +70 °C</td><td class="py-2 pr-4">-40 to +65 °C</td><td class="py-2 pr-4">-45 to +70 °C</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Weight</td><td class="py-2 pr-4">150±20 g</td><td class="py-2 pr-4">300±50 g</td><td class="py-2 pr-4">&lt;300 g</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Envelope (mm)</td><td class="py-2 pr-4">60×60×30</td><td class="py-2 pr-4">64×60×42</td><td class="py-2 pr-4">52×51×52</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Envelope per axis (derived)</td><td class="py-2 pr-4">108,000 mm³</td><td class="py-2 pr-4">80,640 mm³</td><td class="py-2 pr-4">46,000 mm³</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Weight per axis (derived)</td><td class="py-2 pr-4">150 g</td><td class="py-2 pr-4">150 g</td><td class="py-2 pr-4">&lt;100 g</td></tr>
  </tbody>
</table>
<p>The last two rows are arithmetic on published dimensions: per axis, the triad is the lightest and most compact. What it leaves off is integration cost — one connector instead of three, inter-axis alignment a triad gets in manufacture, and one failure mode for all three axes.</p>`,
      },
      {
        h2: 'Axis count is not a grade, and that is where budgets break',
        html: `<p>The trap is assuming a triaxial unit is three single-axis parts. It is not. The F3G20 is a ≤1 °/h device; the FS60 reaches 0.05 °/h, twenty times tighter. Axis count and grade are separate decisions; the second decides most attitude budgets.</p>
<p>Tighter than about 1 °/h on all three axes, the answer is rarely a pile of single-axis units — it is a higher triaxial grade: ≤0.3 °/h on the F3G40S, ≤0.1 on the F3G40, 0.010-0.020 on the F3G80, 0.006-0.015 on the F3G90. The <a href="/products/fog-gyroscopes/" class="text-blue-700 underline">FOG range</a> lists every model with its bias figure and test conditions.</p>
<p>Send the platform, the rotations you must observe, and the attitude error you can carry at the end of the run.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can I build a triaxial sensor from three single-axis gyros?',
        a: 'Yes, and sometimes it is the right call: three LKF-FS60 units give you 0.05 °/h on every axis, twenty times the bias performance of a 1 °/h triad. What you take on is integration — three housings mounted orthogonally, three harnesses, three thermal paths, and an inter-axis alignment you have to machine and measure yourself. Three FS60s also occupy 324,000 mm³ and 450 g against 137,904 mm³ and under 300 g for the LKF-F3G20. Choose single-axis parts when accuracy is the driver; choose a triad when envelope, harness count and alignment effort are.',
      },
      {
        q: 'Does a dual-axis gyro give me attitude, or only rate?',
        a: 'Only rate about two axes. Attitude needs the third rotation observed — either a third gyro axis or an external heading reference — plus integration and correction. A two-axis unit is enough for a two-gimbal stabilization loop, where each axis closes on its own rate sensor and absolute heading comes from a gyrocompass, GNSS course or an encoder. It is not enough for a free body that can roll, pitch and yaw independently.',
      },
      {
        q: 'My platform only rolls a few degrees. Can I skip the third axis?',
        a: 'Work the number first. A single axis tilted 3° reads 0.14% low; at 10° it reads 1.5% low. If that scale error stays inside budget after projection onto the vertical, one axis is enough — which is why the TBM case works with accelerometers supplying the tilt. The third axis becomes necessary when the platform accelerates hard enough that the accelerometers can no longer separate gravity from specific force, because then the projection itself is wrong.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, 0.05-0.20 °/h, 150 g' },
      { model: 'LKF-F2X64', href: '/products/lkf-f2x64/', caption: 'Dual-axis FOG, 0.5-1.0 °/hr, ±400 °/s' },
      { model: 'LKF-F3G20', href: '/products/lkf-f3g20/', caption: 'Triaxial FOG, ≤1 °/h, 52×51×52 mm' },
    ],
    relatedCategory: { name: 'Fiber Optic Gyroscopes', href: '/products/fog-gyroscopes/' },
  },
  {
    slug: 'what-is-bias-stability',
    title: 'Bias Stability Explained: The Single Number That Defines Your Gyro',
    description:
      'Bias stability is quoted with a smoothing time and a confidence level, and it sits beside two other bias figures that answer different questions. What each one governs, and which clears a 12 km dead-reckoning budget.',
    date: '2026-10-23',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'The number that sets the whole drift budget',
        html: `<p><strong>Gyro bias stability</strong> is the figure that decides how far a heading drifts during a run, and on most FOG datasheets it is the first number worth reading. It is also routinely misread: the headline value carries a smoothing time and a confidence level that change what it means, and two other bias specifications sit beside it in the same table. This article separates the three, then runs a 12 km pipeline survey through the arithmetic against all of them.</p>`,
      },
      {
        h2: 'What bias stability measures, and what it does not',
        html: `<p>A gyro at rest outputs something other than zero, and that output moves. Bias stability is the standard deviation of the averaged output over a stated window, in degrees per hour at one sigma — a spread, not a constant offset.</p>
<p>Take a unit specified at 0.05 °/h. That does not mean the output stays within 0.05 °/h of truth; it means that when the output is averaged into 10-second blocks, about 68% of those block averages land within 0.05 °/h of the mean and 95% within 0.10 °/h. A budget built on the 1σ figure holds on roughly two runs in three; if it has to hold on most, use 2σ or 3σ.</p>`,
      },
      {
        h2: 'Why the bracket matters more than the number',
        html: `<p>Bias stability is read off an Allan deviation curve. Plotted against averaging time on log axes, it falls at short scales as white rate noise averages down, flattens at a minimum — the bias instability — and climbs again at long scales as the bias itself wanders.</p>
<p>The quoted figure is that minimum, and the bracket holds the averaging time at which it was found. A gyro specified at 10 s and one at 100 s are not comparable at face value: if the curve is still descending at 10 s, the true floor sits lower and later.</p>
<p>Read the annotation before the number: two datasheets both reading 0.05 °/h can describe instruments that behave differently across a one-hour run.</p>`,
      },
      {
        h2: 'Three bias numbers on the same datasheet',
        html: `<p>Every FOG datasheet carries at least three bias figures answering three different questions. These are the published values for the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a>, in its three grades.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Specification</th>
      <th class="py-2 pr-4 font-semibold">Grade A</th>
      <th class="py-2 pr-4 font-semibold">Grade B</th>
      <th class="py-2 pr-4 font-semibold">Grade C</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Bias stability (°/h, 1σ, 10 s)</td><td class="py-2 pr-4">≤0.20</td><td class="py-2 pr-4">≤0.10</td><td class="py-2 pr-4">≤0.05</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Bias repeatability (°/h, 1σ)</td><td class="py-2 pr-4">≤0.20</td><td class="py-2 pr-4">≤0.10</td><td class="py-2 pr-4">≤0.05</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Full-temperature bias repeatability (°/h)</td><td class="py-2 pr-4">≤1</td><td class="py-2 pr-4">≤0.5</td><td class="py-2 pr-4">≤0.3</td></tr>
  </tbody>
</table>
<p><strong>Bias stability</strong> describes wander during a single run, warm and thermally steady — the input you want when you zero the gyro at the start. <strong>Bias repeatability</strong> describes the power-up-to-power-up spread at constant temperature, what you inherit from a stored calibration when you cannot zero. <strong>Full-temperature bias repeatability</strong> is what remains after compensation across the operating range: six times the first figure on the FS60, 0.3 against 0.05 °/h, and the one that governs whenever the hardware changes temperature.</p>`,
      },
      {
        h2: 'A 12 km pipeline run, worked through',
        html: `<p>A concrete case. An inspection pig runs 12 km of buried crude line in 45 minutes, with no GNSS. The operator wants a corrosion feature located to within 1.5 m, and the only attitude reference is one FOG holding heading after a surface alignment.</p>
<p>Treat the residual bias as constant over the run — the conservative reading of a 1σ figure — and the arithmetic is short. Forty-five minutes is 0.75 h, so 0.05 °/h accumulates 0.0375° of heading, which at 12 km tilts the track sideways by 12000 × tan(0.0375°) ≈ 7.9 m. The 0.10 °/h grade lands at 0.075° and ≈ 15.7 m, the 0.20 °/h grade at 0.15° and ≈ 31 m.</p>
<p>Now add temperature. A line at 60 °C against a 20 °C launch crosses the unit's range during the run, so the 0.3 °/h full-temperature figure applies, not the 0.05 °/h headline: 0.3 × 0.75 = 0.225°, or ≈ 47 m at the far end — more than the whole spread between the three grades.</p>
<p>The requirement is 1.5 m, a heading tolerance of atan(1.5/12000) ≈ 0.0072°, or 0.0096 °/h over 0.75 h — five times better than the C grade delivers. No bias grade closes this budget, so the run needs above-ground markers: at 0.0375° of drift they can sit 1.5 ÷ tan(0.0375°) ≈ 2.3 km apart — the real output of the calculation.</p>`,
      },
      {
        h2: 'Working backwards from a tolerance',
        html: `<ul class="list-disc pl-6 space-y-2">
<li>Convert position tolerance to heading tolerance: θ = atan(Δ/L), in degrees.</li>
<li>Divide by mission duration in hours to get the required bias, in °/h.</li>
<li>Compare that against the governing spec — stability, repeatability or full-temperature repeatability, not whichever is printed first.</li>
<li>If no grade clears it, shorten the distance between references instead of buying accuracy the application cannot use.</li>
</ul>
<p>Step three is where budgets break. The 0.05 °/h figure is measured warm and thermally settled, after a settling time the FS60 puts at under 10 s; a real installation spends the first minutes of every run getting there.</p>`,
      },
      {
        h2: 'Where bias stops being the limiting term',
        html: `<p>Three conditions push bias stability off the top of the error budget:</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Rotation.</strong> Scale factor nonlinearity is ≤100 ppm on the A grade and ≤50 ppm on B and C. At 50 °/s, 100 ppm is 0.005 °/s, or 18 °/h of equivalent rate error — 90 times the 0.20 °/h bias of that grade, and it scales with rate.</li>
<li><strong>Vibration.</strong> The FS60 is specified to 4.2 g over 20–2000 Hz. Past that, rectification of vibration into a bias shift becomes a mounting problem rather than a sensor problem.</li>
<li><strong>Magnetic field.</strong> Sensitivity is ≤0.05 °/h per gauss; Earth's field is around 0.5 gauss, so up to 0.025 °/h is spent before anything is switched on — more near motors or inspection magnets.</li>
</ul>
<p>None of these appear in the bias stability row, and each can exceed it. The <a href="/products/fog-gyroscopes/" class="text-blue-700 underline">FOG range</a> lists every model with its bias figure and measurement window; send the run length, temperature swing and position tolerance and we will run the same budget against the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> grades.</p>`,
      },
    ],
    faq: [
      {
        q: 'If my gyro is 0.05 °/h, is my heading error 0.05° after one hour?',
        a: 'Numerically yes, because a 0.05 °/h offset integrated for one hour is 0.05°. That coincidence is where most of the confusion comes from. At 0.75 h it is 0.0375°, at 4 h it is 0.2° and at 12 h it is 0.6° — heading error grows linearly with time as long as the bias behaves like a fixed offset. Two caveats: the specified figure is 1σ, so roughly one run in three is worse, and treating the bias as an offset is the conservative reading. A bias that averages out over long windows leaves less error than this, so the assumption errs in the safe direction.',
      },
      {
        q: 'Why do some datasheets quote bias stability at 10 s and others at 100 s?',
        a: 'Because the figure is the minimum of an Allan deviation curve, and the minimum sits wherever the sensor noise character puts it. A gyro with low rate noise reaches its floor at short averaging times; a noisier part needs longer. The numbers are not comparable across different windows, since a 10 s figure and a 100 s figure describe different averaging behaviour. Ask for the curve, or at minimum the time constant, before comparing two parts on bias stability alone.',
      },
      {
        q: 'When should I use full-temperature bias repeatability instead of bias stability?',
        a: 'Whenever the hardware changes temperature between alignment and the end of the run. Bias stability is measured with the unit warm and thermally settled, which is rarely what a vehicle, a pod or a downhole tool provides. On the LKF-FS60 the two differ by six times in the C grade, 0.05 against 0.3 °/h, so a budget that uses the smaller number while the unit crosses 40 °C is off by that factor before anything else is counted.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis FOG, ≤0.05 °/h bias stability in the C grade' },
    ],
    relatedCategory: { name: 'Fiber Optic Gyroscopes', href: '/products/fog-gyroscopes/' },
  },
  {
    slug: 'north-seeking-for-drilling',
    title: 'North Seeking for Directional Drilling: Why Gyro Surveying Wins Downhole',
    description:
      'Magnetometers measure a field the drilling environment itself disturbs. How gyroscopic north seeking recovers true azimuth downhole, why accuracy scales with sec(latitude), and how to read a north-seeker datasheet against a well plan.',
    date: '2026-10-22',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'Why a borehole has no absolute reference',
        html: `<p><strong>North seeking for drilling</strong> is the one survey result that cannot be corrected afterwards. Whatever azimuth the tool reports at the kickoff point defines the well path, and every station below inherits that error. <strong>Gyro surveying in drilling</strong> exists because the conventional measurement — a magnetometer package in an MWD string — reads a field that the drilling environment itself disturbs. This guide covers what fails and why, how a gyroscope recovers <strong>downhole orientation</strong> from Earth's rotation, how to read a north-seeker datasheet at your own latitude, and when a station-based gyro run beats continuous MWD.</p>`,
      },
      {
        h2: 'What the magnetometer is actually measuring',
        html: `<p>An MWD package carries three accelerometers and three magnetometers. The accelerometers find gravity, giving inclination and toolface; the magnetometers measure the local field vector, whose angle to the borehole axis gives magnetic azimuth. The method rests on one assumption: only Earth's field is present.</p>
<p>Earth's total field runs roughly 25–65 µT at the surface, and only its horizontal component carries azimuth — a fraction of a small number that shrinks toward the poles. Against it, steel and magnetite are enormous: a drill string a few metres away, a neighbouring cased well, a magnetite ore body or the BHA's own stabilisers each add fields comparable to the horizontal component.</p>
<p>Non-magnetic spacing addresses the first: the sensor sits in a non-magnetic collar, often 15–30 m above the bit, far enough for the steel's field to fall off. That fixes a geometric problem and leaves the geological one — a magnetite stringer crossing the well path has no distance to increase.</p>
<p>A quieter error remains: magnetometers measure from magnetic north, and converting to true north needs a declination for the well's position and date. Declination drifts by a fraction of a degree per year in many regions, and model error passes into true azimuth one-to-one.</p>`,
      },
      {
        h2: 'How a gyroscope recovers true north downhole',
        html: `<p>Earth rotates at 15.041 °/h. A vertical gyro senses Ω·sin(latitude); a horizontal axis pointing north senses Ω·cos(latitude) — about 13.0 °/h at 30°. That is the entire signal a gyrocompass works with, small enough that measurement technique matters as much as sensor quality.</p>
<p>The practical sequence is multi-position: the instrument levels on its accelerometers, measures two orthogonal horizontal axes, rotates about 90° and measures again. Bias is largely common to both positions and cancels in the difference, while the Earth-rate components swap sign. Azimuth then comes from the ratio of the corrected components — an arctangent, not a single reading.</p>
<p>The scaling law follows from that geometry: the signal drops as cos(latitude) while the error floor does not, so heading uncertainty grows as sec(latitude). Hence the "≤1 × secL" form on high-precision datasheets — 1.15 at 30°, 1.41 at 45°, 2.0 at 60°. The reference is true north by construction: no declination model, no magnetic spacing, no correction for a magnetite stringer.</p>`,
      },
      {
        h2: 'Three ways to get azimuth downhole',
        html: `<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Method</th>
      <th class="py-2 pr-4 font-semibold">Reference</th>
      <th class="py-2 pr-4 font-semibold">Station time</th>
      <th class="py-2 pr-4 font-semibold">Magnetic immunity</th>
      <th class="py-2 pr-4 font-semibold">Where it fits</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Magnetic MWD</td><td class="py-2 pr-4">Earth's field</td><td class="py-2 pr-4">Seconds per station</td><td class="py-2 pr-4">None; formation interference uncorrectable</td><td class="py-2 pr-4">Routine wells, dense stations</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Station-based gyro</td><td class="py-2 pr-4">Earth's rotation</td><td class="py-2 pr-4">Minutes per station</td><td class="py-2 pr-4">Full</td><td class="py-2 pr-4">Tie-in, kickoff, relief wells, magnetic-hostile geology</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Gyro while drilling</td><td class="py-2 pr-4">Earth's rotation</td><td class="py-2 pr-4">Continuous</td><td class="py-2 pr-4">Full</td><td class="py-2 pr-4">Where station time dominates the AFE</td></tr>
  </tbody>
</table>
<p>The trade is survey time versus error that cannot be removed later: three degrees of azimuth error across 3000 m of horizontal departure displaces the bottom hole by about 157 m (3000 × sin 3°). A tie-in gyro run is cheap against that.</p>`,
      },
      {
        h2: 'Reading a north-seeker datasheet at your latitude',
        html: `<p>Three north finders cover the usual range of downhole work. The figures below are quoted from published specifications.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Specification</th>
      <th class="py-2 pr-4 font-semibold">LKF-MSN300</th>
      <th class="py-2 pr-4 font-semibold">LKF-MSN302</th>
      <th class="py-2 pr-4 font-semibold">LKF-MSN300H</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Self north-seeking accuracy (°, 1σ)</td><td class="py-2 pr-4">≤1 × secL</td><td class="py-2 pr-4">≤0.5 × secL</td><td class="py-2 pr-4">≤2.5 × secL</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Full-temperature bias (°/h, 3σ)</td><td class="py-2 pr-4">≤0.6</td><td class="py-2 pr-4">≤0.3</td><td class="py-2 pr-4">≤1.5</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Bias stability (°/h, 10 s)</td><td class="py-2 pr-4">≤0.1</td><td class="py-2 pr-4">≤0.1</td><td class="py-2 pr-4">≤0.5</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Angle random walk (°/√h)</td><td class="py-2 pr-4">≤0.01</td><td class="py-2 pr-4">≤0.01</td><td class="py-2 pr-4">≤0.03</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Attitude accuracy (°, 1σ)</td><td class="py-2 pr-4">≤0.2</td><td class="py-2 pr-4">≤0.05</td><td class="py-2 pr-4">≤0.2</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Angular rate range (°/s)</td><td class="py-2 pr-4">±200</td><td class="py-2 pr-4">±200</td><td class="py-2 pr-4">±500</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Operating temperature (°C)</td><td class="py-2 pr-4">-40 to +120</td><td class="py-2 pr-4">-40 to +85</td><td class="py-2 pr-4">-40 to +120</td></tr>
  </tbody>
</table>
<p>Read the first row with your latitude substituted: at L = 30° the <a href="/products/lkf-msn300/" class="text-blue-700 underline">LKF-MSN300</a> figure becomes ≤1.15° and the <a href="/products/lkf-msn302/" class="text-blue-700 underline">LKF-MSN302</a> ≤0.58°; at L = 60°, ≤2.0° and ≤1.0°. Same instruments, different well location.</p>
<p>Full-temperature bias matters more than room-temperature bias in a borehole, where the tool sees a ramp down and back. The 0.3 °/h of the MSN302 against 0.6 °/h on the MSN300 is what finer thermal calibration buys, and it lands in the azimuth budget at depth.</p>
<p>One check is worth carrying: at 30° latitude the horizontal Earth rate is 13.0 °/h, so with 0.5 °/h left uncancelled the azimuth error is roughly 2.2° (0.5 ÷ 13.0, in radians). Differencing across positions removes that term — a single gyro reading is not a heading.</p>`,
      },
      {
        h2: 'Deployment constraints that pick the tool',
        html: `<ul class="list-disc pl-6 space-y-2">
<li><strong>String geometry.</strong> No magnetic spacing requirement, so it surveys inside casing, through tubing or on wireline — configurations where a magnetic tool reads nothing, and why gyros are used for whipstock and casing-exit orientation.</li>
<li><strong>Temperature.</strong> The MSN300 and MSN300H are rated to +120 °C, the MSN302 to +85 °C. Compare against bottom-hole static temperature at total depth plus tool residence time, not surface conditions.</li>
<li><strong>Dynamics.</strong> ±200 °/s covers static station work; ±500 °/s on the MSN300H is margin for faster running. All three are specified to 500 g / 1 ms shock.</li>
<li><strong>Power and data.</strong> ≤2 W steady state, 5–12 V supply, ≤2 s start-up and 200 Hz maximum update rate suit memory-tool and battery-pack designs.</li>
</ul>`,
      },
      {
        h2: 'Specifying a gyro survey for a well plan',
        html: `<p>Four inputs decide the instrument: latitude of surface location and target, maximum inclination and dogleg severity, bottom-hole static temperature at total depth, and the azimuth uncertainty you can carry there. Add the deployment method — wireline, memory or through-pipe — and the choice resolves to one model.</p>
<p>For a tie-in reference to a magnetic programme, ≤1 × secL with a +120 °C rating is the usual starting point. If the entire azimuth budget rests on the gyro, ≤0.5 × secL and 0.05° attitude accuracy argue for the MSN302 — provided the well stays inside its +85 °C limit. The <a href="/products/imu/" class="text-blue-700 underline">IMU and north seeker range</a> covers both, plus the high-dynamic variant.</p>
<p>Send the well plan — latitude, maximum inclination, temperature at total depth, and the azimuth uncertainty you need — and we will confirm which configuration fits before the tool goes in the hole.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can a gyro survey be run inside casing or through tubing?',
        a: 'Yes. The measurement depends on Earth rotation, not on the local magnetic field, so steel in the hole has no effect on it. That is why gyro tools are used for casing-exit and whipstock orientation, where a magnetic tool has nothing to read. The constraints are tool diameter, temperature rating and the need to remain stationary during the measurement sequence — not magnetic spacing.',
      },
      {
        q: 'Why does north-seeking accuracy get worse at high latitude?',
        a: 'The horizontal component of Earth rate falls as cos(latitude) while bias and noise stay roughly constant, so heading uncertainty grows as sec(latitude). Datasheets express this directly: a ≤1 × secL instrument is 1° at the equator, 1.15° at 30°, 1.41° at 45° and 2.0° at 60°. Above roughly 70° the penalty exceeds a factor of three and averaging time or a different technique has to be planned for.',
      },
      {
        q: 'Do I still need magnetic MWD data if I run a gyro?',
        a: 'Usually yes. MWD gives dense, cheap inclination and azimuth along the well, while the gyro provides an absolute true-north tie-in at selected stations. Running both lets you quantify the magnetic error — declination model, drill-string interference, formation effects — and correct the continuous survey against a reference that cannot drift with the steel around it.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSN300', href: '/products/lkf-msn300/', caption: 'MEMS north finder, ≤1 × secL, rated to +120 °C' },
      { model: 'LKF-MSN302', href: '/products/lkf-msn302/', caption: 'MEMS north finder, ≤0.5 × secL, 0.05° attitude accuracy' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },
  {
    slug: 'fiber-coil-winding-process',
    title: 'Inside Fiber Coil Winding: Why Precision Winding Defines FOG Performance',
    description:
      'Winding pattern, tension and traverse set a FOG coil\'s bias drift before a single test is run. How symmetric winding cancels Shupe error, and what tension and turn-count specifications actually control.',
    date: '2026-10-21',
    readingTime: 5,
    tag: 'Technology',
    sections: [
      {
        h2: 'Where FOG accuracy is actually decided',
        html: `<p><strong>Fiber coil winding</strong> is where a gyroscope's error budget is set, long before anything is tested. If the turns are laid down with the wrong symmetry, the wrong tension or a 0.1-turn length error, the coil will drift and nothing downstream recovers it. This guide covers what <strong>fiber optic coil manufacturing</strong> actually controls — winding pattern, tension and traverse — and what each does to the numbers on a datasheet.</p>`,
      },
      {
        h2: 'Shupe error: the drift mechanism that lives in the winding',
        html: `<p>The dominant drift term is <strong>Shupe error</strong>, a thermally induced non-reciprocity. Counter-propagating beams share one length of fiber, but they traverse any given section at different times. If that section is at a different temperature when the clockwise beam passes than when the counter-clockwise beam arrives, the two accumulate unequal phase — and the interferometer reads the difference as rotation.</p>
<p>A ramp of a fraction of a degree per minute across the coil is enough, and because the mechanism is geometric it can be attacked geometrically.</p>`,
      },
      {
        h2: 'Four-pole, eight-pole, sixteen-pole: what the symmetry buys you',
        html: `<p>If fiber sections equidistant from the coil midpoint are placed <em>radially adjacent</em> to one another, a thermal wave diffusing inward reaches both counter-propagating beams at almost the same instant. Their phase errors become equal and cancel in the difference. That is the whole idea behind symmetric winding, and the pole count describes how finely the symmetry is arranged:</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Four-pole (quadrupole)</strong> — the workhorse of production FOG coils. Layers are wound in pairs about the fiber midpoint, and the arrangement typically cuts Shupe error by roughly an order of magnitude against a simple two-pole pattern.</li>
<li><strong>Eight-pole (octupole)</strong> — finer pairing again, aimed at fast thermal transients, steep radial gradients or the higher accuracy grades.</li>
<li><strong>Sixteen-pole</strong> — the finest symmetry used in routine production. Drift gains over eight-pole are smaller, while winding time and process discipline go up.</li>
</ul>
<p>What survives is the transition region: the pigtails must leave the coil together, and lead routing asymmetry is usually the residual Shupe term in an otherwise well-wound coil.</p>`,
      },
      {
        h2: 'Tension: the parameter that trades loss against long-term drift',
        html: `<p>Winding tension decides how the coil behaves after it leaves the machine. Too loose, and layers settle under vibration; every relative movement between layers appears as a phase error. Too tight, and the fiber sits under sustained stress — in polarization-maintaining fiber that shifts the stress-induced birefringence, degrades polarization holding, and lets viscoelastic creep act as the coil thermal-cycles.</p>
<p>What matters is not the setpoint but its <em>steadiness</em>. ±0.5 g at 20 r/min over a 5–50 g range is about 1% at mid-range, and that figure is quoted at a stated speed for a reason: the tension loop has finite bandwidth while the spindle accelerates and decelerates within every layer. A profile that outruns the loop produces exactly the layer-to-layer variation the specification exists to prevent.</p>`,
      },
      {
        h2: 'Traverse and turn count: the two numbers behind scale factor',
        html: `<p>Traverse control places each turn against the previous one. Layer pitch has to track the coated diameter — 245 μm for standard PM fiber, 135 μm for the thin-coated fiber used in compact coils — and any mismatch produces crossovers or gaps. A crossover breaks the radial adjacency the pattern was built to create and concentrates stress at the crossing.</p>
<p>Turn count matters for a different reason: fiber length sits directly in the Sagnac scale factor, which scales with radius times length. On the <a href="/products/lkf-fc/" class="text-blue-700 underline">LKF-FC60</a> geometry (39 mm ID, 55 mm OD) one turn is about 148 mm, so a 0.1-turn error on a 500 m coil is roughly 30 ppm of length — and therefore of scale factor. Counting resolution is a scale-factor specification in disguise.</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Parameter</th>
      <th class="py-2 pr-4 font-semibold">LKF-RH04</th>
      <th class="py-2 pr-4 font-semibold">LKF-RH16</th>
      <th class="py-2 pr-4 font-semibold">LKF-RH16A</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Fiber diameter range</td><td class="py-2 pr-4">Φ0.1–0.26 mm</td><td class="py-2 pr-4">Φ0.1–0.5 mm</td><td class="py-2 pr-4">Φ0.1–0.5 mm</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Winding speed</td><td class="py-2 pr-4">40 r/min</td><td class="py-2 pr-4">0–50 r/min</td><td class="py-2 pr-4">0–80 r/min</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Max fixture diameter</td><td class="py-2 pr-4">250 mm</td><td class="py-2 pr-4">250 mm</td><td class="py-2 pr-4">250 mm</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Tension range</td><td class="py-2 pr-4">5–50 g</td><td class="py-2 pr-4">5–50 g</td><td class="py-2 pr-4">3–50 g</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Tension accuracy</td><td class="py-2 pr-4">±0.5 g @ 20 r/min</td><td class="py-2 pr-4">±0.5 g @ 20 r/min</td><td class="py-2 pr-4">±0.5 g @ 20 r/min</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Traverse stroke</td><td class="py-2 pr-4">0–60 mm</td><td class="py-2 pr-4">200 mm</td><td class="py-2 pr-4">200 mm</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Turn counting resolution</td><td class="py-2 pr-4">0.1 turn</td><td class="py-2 pr-4">0.1 turn</td><td class="py-2 pr-4">0.01 turn</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Dimensions (L×W×H)</td><td class="py-2 pr-4">1900×1100×2000 mm</td><td class="py-2 pr-4">2200×1100×2000 mm</td><td class="py-2 pr-4">1500×1150×1900 mm</td></tr>
  </tbody>
</table>
<p>The 0–60 mm stroke on the RH04 matches its narrow fiber range and fixed 40 r/min spindle. The 200 mm stroke and 0–80 r/min spindle on the <a href="/products/lkf-rh16a/" class="text-blue-700 underline">LKF-RH16A</a> target larger builds, and its 0.01-turn counting resolution is the finer scale-factor instrument of the three.</p>`,
      },
      {
        h2: 'From fiber to a characterised coil',
        html: `<p>The process ends with a component, not an anonymous spool. An independent, self-supporting coil removes the fixture from the strain path — the reason the LKF-FC family is wound as a standalone structure — and is then bonded and cured so the tension set on the machine survives thermal cycling.</p>
<p>Coil geometry, fiber length and achievable grade are one design decision:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Coil</th>
      <th class="py-2 pr-4 font-semibold">Wavelength</th>
      <th class="py-2 pr-4 font-semibold">ID / OD / height</th>
      <th class="py-2 pr-4 font-semibold">Fiber length</th>
      <th class="py-2 pr-4 font-semibold">Target FOG accuracy (10 s avg.)</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-FC60</td><td class="py-2 pr-4">1310 nm</td><td class="py-2 pr-4">39/55/8.5 mm</td><td class="py-2 pr-4">500 ±10 m</td><td class="py-2 pr-4">0.1 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-FC98</td><td class="py-2 pr-4">1550 nm</td><td class="py-2 pr-4">75/93/12 mm</td><td class="py-2 pr-4">1460 ±10 m</td><td class="py-2 pr-4">0.015 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">LKF-FC120</td><td class="py-2 pr-4">1550 nm</td><td class="py-2 pr-4">93.5/113/13.5 mm</td><td class="py-2 pr-4">2220 ±10 m</td><td class="py-2 pr-4">0.003 °/h</td></tr>
  </tbody>
</table>
<p>Radius and length grow together, and that is the normal trade: sensitivity rises with their product, while loss, cost and thermal mass rise too. Winding has to preserve what the design bought.</p>`,
      },
      {
        h2: 'Matching the machine to the coil, not the other way round',
        html: `<p>Machine selection starts from the coil drawing. Fix the outer diameter and required bias stability, derive fiber length and diameter, then check that traverse stroke and tension range cover the build. Thin 135 μm fiber at low tension needs the 3–50 g end of the RH16A's range; a 500 m coil of standard 245 μm fiber is unremarkable for either 200 mm machine.</p>
<p>If you are setting up or expanding coil production, the <a href="/products/fiber-optic/" class="text-blue-700 underline">fiber devices and equipment range</a> covers winding machines, UV curing chambers and the coils themselves. Send the coil drawing and the target grade, and we will confirm which winding configuration fits before you commit to a spindle.</p>`,
      },
    ],
    faq: [
      {
        q: 'Which winding pattern gives the lowest Shupe error?',
        a: 'On paper, the finest symmetry available — sixteen-pole. In practice, four-pole is the standard for production coils, with eight-pole used where thermal transients are fast or the grade is high. A finer pattern costs winding time and demands tighter tension and traverse control, so specify it from the drift requirement rather than the pole count.',
      },
      {
        q: 'Why is tension accuracy always quoted at a specific winding speed?',
        a: 'Because the tension loop has finite bandwidth while the spindle accelerates and decelerates within each layer. ±0.5 g at 20 r/min is a real figure at that speed; run the spindle faster and the loop lags the demand, so the layer-to-layer variation grows above the quoted number. Always ask for the accuracy at the speed you intend to run.',
      },
      {
        q: 'Does more fiber always mean better performance?',
        a: 'No. Sensitivity rises with radius times length, but so do insertion loss, cost and the thermal mass the winding pattern has to manage. Past a point the added length buys less than the loss costs, and if symmetry or tension control degrades, drift gets worse rather than better. Length should come from the required angle random walk, not from the largest coil that fits the housing.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-RH16', href: '/products/lkf-rh16/', caption: 'Fiber coil winding machine, 0–50 r/min' },
      { model: 'LKF-RH16A', href: '/products/lkf-rh16a/', caption: 'Fiber coil winding machine, 0–80 r/min, 0.01-turn counting' },
    ],
    relatedCategory: { name: 'Fiber Devices & Equipment', href: '/products/fiber-optic/' },
  },
  {
    slug: 'how-mems-accelerometer-works',
    title: 'How MEMS Accelerometers Work: From Capacitive Sensing to Navigation',
    description:
      'A capacitive MEMS accelerometer converts the deflection of a microscopic proof mass into a calibrated acceleration reading. How the sense element and signal chain work, why range and resolution trade against each other, and which datasheet line actually limits navigation accuracy.',
    date: '2026-10-21',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'The working principle in one pass',
        html: `<p>A <strong>MEMS accelerometer</strong> is a mechanical device before it is an electronic one: a silicon proof mass on flexures a few micrometres wide, displaced by acceleration and measured. That is the full <strong>MEMS accelerometer working principle</strong>, and in the <strong>capacitive accelerometer</strong> the measurement is a change in capacitance across a gap measured in micrometres, so every datasheet figure traces back to how well that gap is controlled. This guide follows the signal from proof mass to output, then the two trade-offs that matter: range against resolution, and bandwidth against noise.</p>`,
      },
      {
        h2: 'Inside the sense element: proof mass, flexures and a gap',
        html: `<p>Strip the package away and a capacitive accelerometer is a plate capacitor whose moving electrode is the proof mass. Deflection follows Hooke's law: the mass settles where spring force balances inertial force, so displacement is <strong>x = m · a / k</strong>, with m the proof mass and k the flexure stiffness. Capacitance varies as C = εA/d, so nanometres of travel yield femtofarads of change. Two consequences matter:</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Stiffness sets the scale factor.</strong> Soft flexures give more deflection per g and more signal, but less travel before the mass hits a mechanical stop — which is where range comes from.</li>
<li><strong>Detection is differential.</strong> Electrodes on both sides are read as C1 − C2, so gap expansion, dielectric ageing and supply drift cancel in the subtraction — how a part holds single-digit micro-g bias stability while surviving 3,000 g unpowered shock.</li>
</ul>`,
      },
      {
        h2: 'From capacitance to a number the navigation filter can use',
        html: `<p>Between the sense element and the output pin sits a chain whose design shows up directly in the numbers you compare:</p>
<ul class="list-disc pl-6 space-y-2">
<li><strong>Sensing and demodulation.</strong> Charge or voltage sensing converts femtofarads into usable voltage; carrier-based schemes move the measurement away from 1/f noise, then demodulate to baseband.</li>
<li><strong>Closed-loop rebalance.</strong> Electrostatic force holds the mass at null, and the voltage needed is proportional to acceleration. Linearity improves because the mass barely moves — the reason a production part can quote scale factor nonlinearity below 300 ppm.</li>
<li><strong>Calibration on die.</strong> A sigma-delta modulator and decimation filter trade bandwidth against noise, while an on-chip temperature sensor drives compensation coefficients from a factory sweep; the residual afterwards is a separate datasheet line from the raw temperature coefficient.</li>
</ul>`,
      },
      {
        h2: 'Range against resolution: the trade-off is mechanical, not electronic',
        html: `<p>Extending range means stiffening the flexures, and stiffer flexures mean less deflection per g — less signal for the same noise floor, so input-referred noise rises with range. The single-axis <a href="/products/lkf-mxh/" class="text-blue-700 underline">LKF-MXH family</a> shows the pattern across five variants of one design:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Variant</th>
      <th class="py-2 pr-4 font-semibold">Range</th>
      <th class="py-2 pr-4 font-semibold">Noise density</th>
      <th class="py-2 pr-4 font-semibold">Bias instability (Allan)</th>
      <th class="py-2 pr-4 font-semibold">Bandwidth (-3 dB)</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">MXH02HC</td><td class="py-2 pr-4">2 g</td><td class="py-2 pr-4">&lt;3 µg/√Hz</td><td class="py-2 pr-4">&lt;0.5 µg</td><td class="py-2 pr-4">&gt;10 Hz</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">MXH10HC</td><td class="py-2 pr-4">10 g</td><td class="py-2 pr-4">&lt;4 µg/√Hz</td><td class="py-2 pr-4">&lt;0.75 µg</td><td class="py-2 pr-4">&gt;140 Hz</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">MXH30HC</td><td class="py-2 pr-4">30 g</td><td class="py-2 pr-4">&lt;6 µg/√Hz</td><td class="py-2 pr-4">&lt;1 µg</td><td class="py-2 pr-4">&gt;140 Hz</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">MXH60HC</td><td class="py-2 pr-4">60 g</td><td class="py-2 pr-4">&lt;30 µg/√Hz</td><td class="py-2 pr-4">&lt;3 µg</td><td class="py-2 pr-4">&gt;150 Hz</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">MXH99HC</td><td class="py-2 pr-4">100 g</td><td class="py-2 pr-4">&lt;40 µg/√Hz</td><td class="py-2 pr-4">&lt;5 µg</td><td class="py-2 pr-4">&gt;150 Hz</td></tr>
  </tbody>
</table>
<p>From 2 g to 30 g, range grows fifteenfold while noise density only doubles; from 30 g to 100 g, range grows about threefold and noise density nearly sevenfold. A platform that genuinely needs 100 g pays an order of magnitude in resolution, so specify range from the manoeuvre envelope plus margin.</p>`,
      },
      {
        h2: 'Why a stationary accelerometer reads 1 g',
        html: `<p>An accelerometer does not measure gravity. It measures proper acceleration — non-gravitational force per unit mass — and at rest the only such force is the table pushing up, so the vertical channel reads +1 g. A part in free fall reads zero.</p>
<p>That is what makes tilt measurement possible: tilt the sensitive axis by θ and the component along it is <strong>a = g · sin θ</strong>, so one milligram is about 0.057° near level. Sensitivity peaks at zero tilt and collapses near vertical, which is why practical tilt instruments combine two or three axes. The arithmetic runs backwards too: 0.1° of static tilt accuracy means sensor, mounting and thermal environment must hold about 1.7 mg combined.</p>`,
      },
      {
        h2: 'Two-axis parts: fewer packages, more alignment discipline',
        html: `<p>A dual-axis part measures two orthogonal in-plane axes from one proof mass. The <a href="/products/lkf-mxd/" class="text-blue-700 underline">LKF-MXD</a> covers X and Y in a single CLCC48 package at 5, 10 or 16 g, with 150 Hz bandwidth, delay below 1.5 ms, start-up below 100 ms and Allan bias instability of 2, 4 and 5 µg. The trade is alignment: two axes share a mounting plane and characterised orthogonality, which two single-axis parts cannot. Uncorrected misalignment rotates the acceleration vector before integration, and is expensive to find later.</p>`,
      },
      {
        h2: 'What the navigation error budget actually consumes',
        html: `<p>The accelerometer supplies specific force, which a navigation filter integrates twice into position. A constant 1 mg of unmodelled acceleration produces roughly 17.7 m of position error after one minute, 440 m after five and 1.8 km after ten. Square-of-time growth means a one-minute GNSS outage is survivable with an ordinary industrial part, while ten minutes demands bias knowledge in the tens of micro-g.</p>
<p>The Allan floor in that table is not what limits navigation. MXH10HC holds bias stability below 1.5 µg at 10 s smoothing and below 0.75 µg on the Allan curve, yet its residual bias after factory temperature compensation is ±0.05 mg — ±50 µg, two orders of magnitude larger. The floor describes silicon in a stable environment; the residual describes it after a thermal cycle inside a real enclosure. Budget from the second. Rectification error is quoted separately for the same reason: next to rotating machinery it can exceed static bias error by an order of magnitude.</p>
<p>If you are specifying from an error budget rather than a catalogue, the <a href="/products/accelerometers/" class="text-blue-700 underline">accelerometer product range</a> lists both families side by side, and our engineers will check a candidate against your drift requirement.</p>`,
      },
    ],
    faq: [
      {
        q: 'Does a higher-resolution accelerometer always give better navigation accuracy?',
        a: 'No. Resolution is the smallest change the part can report; navigation accuracy is limited by bias stability and, more importantly, by the residual bias left after temperature compensation. A part with an excellent resolution figure and a 0.5 mg compensated residual will dead-reckon worse over ten minutes than a noisier part whose residual sits at 50 µg. Match the datasheet line you are reading to the error term you are budgeting.',
      },
      {
        q: 'What does noise density in µg/√Hz tell me that the resolution figure does not?',
        a: 'How the noise behaves when you filter. Total noise over a bandwidth is roughly noise density multiplied by the square root of that bandwidth, so a part quoting <4 µg/√Hz delivers about 47 µg rms of noise across a 140 Hz band. The resolution figure describes a single conversion and says nothing about what survives averaging; density and bandwidth together do.',
      },
      {
        q: 'Can one accelerometer serve both tilt sensing and vibration measurement?',
        a: 'Rarely at the same specification. Tilt sensing wants low noise and low bias drift in a narrow band, which is what the 2 g variant of the LKF-MXH family is built for — under 3 µg/√Hz with bandwidth above 10 Hz. Vibration measurement wants bandwidth, and the 60 g and 100 g variants reach above 150 Hz at roughly an order of magnitude more noise density. Channel count is usually cheaper than compromising both.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MXH', href: '/products/lkf-mxh/', caption: 'Single-axis MEMS accelerometer' },
      { model: 'LKF-MXD', href: '/products/lkf-mxd/', caption: 'Dual-axis MEMS accelerometer' },
    ],
    relatedCategory: { name: 'Accelerometers', href: '/products/accelerometers/' },
  },
  {
    slug: 'imu-for-uav-guide',
    title: 'Choosing an IMU for UAV Applications: A Practical Guide',
    description:
      'A UAV inertial unit has to earn every gram and watt it draws. How to match IMU class to airframe — micro multirotor, medium fixed wing, long-endurance and GNSS-denied — plus the vibration and GNSS-aiding checks that decide how it behaves in the field.',
    date: '2026-10-20',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'What a UAV actually asks of its IMU',
        html: `<p>Picking an <strong>IMU for UAV</strong> platforms is mostly a sequencing problem: airframe and mission profile narrow the accuracy class, then size, power and vibration behavior narrow the shortlist, and the GNSS architecture you plan to fly determines how much accuracy you actually need to buy. A <strong>drone IMU sensor</strong> feeds the flight controller with angular rate and acceleration hundreds of times per second; every attitude loop, every position hold and every survey-grade output downstream inherits its errors. This guide walks through that sequence in order, so the specification decision lands on numbers instead of datasheet adjectives.</p>`,
      },
      {
        h2: 'Match the IMU class to the airframe',
        html: `<p>Different airframes fail in different ways when the sensor is wrong. The table below is the starting grid most UAV integrators work from:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Platform</th>
      <th class="py-2 pr-4 font-semibold">Typical mission</th>
      <th class="py-2 pr-4 font-semibold">IMU class that fits</th>
      <th class="py-2 pr-4 font-semibold">Why</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Micro multirotor (&lt;2 kg)</td><td class="py-2 pr-4">Inspection, photography, short-range mapping</td><td class="py-2 pr-4">Industrial MEMS IMU</td><td class="py-2 pr-4">Short sorties; GNSS nearly always in view; attitude loop quality and SWaP dominate</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Medium fixed wing / VTOL (5–25 kg)</td><td class="py-2 pr-4">Survey, cargo, patrol</td><td class="py-2 pr-4">Tactical MEMS IMU or integrated GNSS/INS</td><td class="py-2 pr-4">Longer legs and mapping payloads need stable attitude and low noise for image stitching</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Long-endurance / GNSS-denied</td><td class="py-2 pr-4">BVLOS, contested airspace, tunnels and indoor flight</td><td class="py-2 pr-4">FOG-based INS</td><td class="py-2 pr-4">Unaided drift must stay bounded for the whole outage, which MEMS class cannot sustain</td></tr>
  </tbody>
</table>
<p>The third row is the expensive one to get wrong: once satellites drop out, position error growth is set almost entirely by gyro quality, and no amount of post-processing recovers it.</p>`,
      },
      {
        h2: 'SWaP: the constraint that narrows the list first',
        html: `<p>On an aircraft, every sensor pays rent in grams and watts. A compact integrated unit such as the <a href="/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105 mini MEMS integrated navigation system</a> draws ≤0.5 W steady-state, fits in 41.5 × 35.5 × 9.5 mm, starts up in ≤3 s and outputs at up to 100 Hz — the kind of envelope that drops into a small airframe without reshaping the power budget. Its gyro range of ±300 °/s and accelerometer range of ±16 g cover the maneuver envelope of fixed-wing and multirotor flight control comfortably.</p>
<p>If the payload bay takes a gimbal or electro-optical pod rather than a full navigation unit, a raw six-axis module is often the better fit. The <a href="/products/lkf-msu204b/" class="text-blue-700 underline">LKF-MSU204B MEMS IMU</a> runs from a 3.3 V nominal supply, starts in ≤2 s, measures 47.0 × 44.0 × 14.0 mm and is rated for 20,000 h MTBF — packaged for the vibration environment a pod sees on a rotating wing.</p>`,
      },
      {
        h2: 'Vibration: the spec-sheet killer',
        html: `<p>UAV IMUs rarely fail on the bench; they fail bolted next to a pair of unbalanced props. Rotating machinery injects broadband vibration that the sensor rectifies into a DC-like bias error — so the drift you measure in flight can be several times worse than the datasheet figure, which is usually taken static. Three mitigations work together:</p>
<ul class="list-disc pl-6 space-y-1">
  <li><strong>Mounting isolation.</strong> Damped mounts tuned below the propeller blade-pass frequency keep the largest energy out of the sensing axes.</li>
  <li><strong>Vibration qualification data.</strong> Ask for bias behavior under vibration, not just static bias. The LKF-MSU204B is qualified at 10–2000 Hz with 6.06 g RMS vibration and 30 g / 11 ms shock — numbers that describe airframe reality better than a room-temperature bias line.</li>
  <li><strong>Full-temperature calibration.</strong> Airframes see large temperature swings in a single sortie; sensors compensated across the full operating range hold their error model in flight instead of only at 25 °C.</li>
</ul>`,
      },
      {
        h2: 'Design the GNSS aiding, not just the sensor',
        html: `<p>In practice, <strong>UAV inertial navigation</strong> is almost never an IMU alone — it is an IMU tightly coupled with GNSS, and often a magnetometer and barometer. That architecture changes the buying decision: the better your aiding sources, the lower the IMU class you can accept, and the shorter the outages you need to ride through unaided.</p>
<p>The LKF-MSU105 illustrates the arithmetic. With single-point GNSS it holds 3 m horizontal position (1σ); with RTK corrections it holds 0.02 m + 1 ppm. Heading comes in at 0.5° single-antenna in dynamic flight, or 0.2° with a 1 m dual-antenna baseline — and roll/pitch reach 0.1° with dual antennas. For a survey UAV, that RTK-aided pair is often the difference between a usable map and a re-flight. Conversely, if the mission profile includes regular satellite outages, budget unaided drift first and let that number dictate the gyro class, then pick the aiding package around it.</p>`,
      },
    ],
    faq: [
      {
        q: 'Do I need a FOG IMU on my drone?',
        a: 'Only if the platform must hold accurate dead reckoning through long GNSS outages. For missions where satellites are available most of the time, a tactical MEMS IMU with good aiding delivers comparable real-world position and attitude — at a fraction of the size, power and cost. Reserve FOG class for long-endurance, BVLOS or GNSS-contested profiles where unaided drift is the binding requirement.',
      },
      {
        q: 'What gyro and accelerometer range does a UAV need?',
        a: 'Flight-control applications rarely exceed a few hundred degrees per second, so a ±300 to ±500 °/s gyro range covers fixed-wing, multirotor and VTOL maneuvering with margin. Accelerometer range depends on the landing and vibration environment more than on flight itself — ±16 g suits most airframes, while pods exposed to hard shock benefit from wider range and a qualified shock rating.',
      },
      {
        q: 'Why does my IMU drift in flight even when GNSS is fine?',
        a: 'Position staying locked while attitude wanders usually points to installation and environment rather than the sensor itself: vibration rectification from prop imbalance, a mounting frame that flexes with temperature, or misalignment between the IMU axes and the airframe axes. Isolate the mount, verify the alignment angles, and check that the sensor is calibrated across the temperatures your sortie actually reaches.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'Mini MEMS integrated navigation system' },
      { model: 'LKF-MSU204B', href: '/products/lkf-msu204b/', caption: 'MEMS IMU for pods and stabilization' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },
  {
    slug: 'gnss-denied-navigation-solutions',
    title: 'GNSS-Denied Navigation: 5 Approaches Compared',
    description:
      'When GNSS is jammed, spoofed or simply unavailable, five navigation approaches keep a platform on track. How pure inertial navigation, gyroscopic north finding, terrain-referenced, visual and magnetic navigation compare — and how to architect around an outage.',
    date: '2026-10-19',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'Why GNSS-denied navigation is now a design requirement',
        html: `<p>Satellite positioning has stopped being something you can assume. Receivers are jammed around conflict zones, spoofed in contested airspace, and simply unreachable underground, underwater, indoors and between tall buildings. <strong>GNSS-denied navigation</strong> — keeping a valid position, velocity and attitude solution when satellites are unavailable or unreliable — has moved from a military niche to a standard requirement for UAVs, ground vehicles, marine platforms and drilling tools. This guide compares the five main ways to achieve <strong>navigation without GPS</strong>: pure inertial navigation, gyroscopic north finding, terrain-referenced navigation, visual navigation and magnetic navigation, and shows where each one earns its place.</p>`,
      },
      {
        h2: 'The five approaches at a glance',
        html: `<p>No single source solves every outage. In practice a resilient architecture layers several of them, with inertial sensors at the core. The table below summarizes what each approach contributes:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Approach</th>
      <th class="py-2 pr-4 font-semibold">What it provides</th>
      <th class="py-2 pr-4 font-semibold">External dependencies</th>
      <th class="py-2 pr-4 font-semibold">Typical fit</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Pure inertial (FOG/MEMS INS)</td><td class="py-2 pr-4">Continuous position, velocity and attitude by dead reckoning</td><td class="py-2 pr-4">None — fully self-contained, jam-immune</td><td class="py-2 pr-4">UAVs, vehicles, vessels, drilling tools</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Gyroscopic north finding</td><td class="py-2 pr-4">True heading from Earth rotation</td><td class="py-2 pr-4">None — passive measurement of Earth&#39;s spin</td><td class="py-2 pr-4">Pre-mission alignment, downhole and mining orientation</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Terrain-referenced navigation</td><td class="py-2 pr-4">Position updates by matching altitude profiles to a terrain database</td><td class="py-2 pr-4">Terrain relief, stored database</td><td class="py-2 pr-4">Low-altitude flight over mapped terrain</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Visual navigation (VIO)</td><td class="py-2 pr-4">Position and attitude from camera feature tracking</td><td class="py-2 pr-4">Light and visible texture</td><td class="py-2 pr-4">Indoor UAVs, inspection, last-mile delivery</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Magnetic anomaly navigation</td><td class="py-2 pr-4">Coarse position fixes by geomagnetic map matching</td><td class="py-2 pr-4">Regional magnetic maps; passive but low resolution</td><td class="py-2 pr-4">Long-endurance backup layer</td></tr>
  </tbody>
</table>`,
      },
      {
        h2: 'Pure inertial navigation: the backbone',
        html: `<p>An inertial navigation system integrates angular rate from gyroscopes and specific force from accelerometers to produce position, velocity and attitude at high update rate, with no transmissions and no dependency on any external station. That makes it the only approach that works everywhere, all the time — and also the one whose error grows with time, because every gyro bias integrates into attitude, and attitude error tilts the acceleration vector into the position solution.</p>
<p>Gyro grade is therefore the design lever. A <a href="/products/lkf-fsi301/" class="text-blue-700 underline">FOG-based INS such as the LKF-FSI301</a> uses closed-loop fiber optic gyroscopes with a bias stability of ≤0.03 °/h (10 s smoothing) and an Allan bias instability of ≤0.006 °/h, plus self north-seeking to ≤0.1° × secL — a specification class intended for long unaided stretches on UAVs, ground vehicles and marine platforms. MEMS-grade systems trade drift rate for size, weight and cost, and are the right backbone when outages are short or aiding sources are frequent.</p>`,
      },
      {
        h2: 'Gyroscopic north finding: absolute heading without a signal',
        html: `<p>Dead reckoning is only as good as its heading. A heading error of 0.1° displaces the estimated position by roughly 17 m over 10 km of travel — and a magnetic compass cannot deliver reliable heading near steel structures, drill strings, vehicles or ore bodies. A gyroscopic north finder solves this by sensing the horizontal component of Earth rotation, which points to true north with no dependency on any magnetic or radio source.</p>
<p>North finders come in FOG and MEMS flavors. A compact <a href="/products/lkf-msn300/" class="text-blue-700 underline">MEMS north finder such as the LKF-MSN300</a> delivers self north-seeking accuracy of ≤1° × secL in a Φ31.8 × 85 mm, 145 g package drawing ≤2 W, rated from −40 to +120 °C — small and frugal enough to ride inside downhole surveying instruments and mining equipment, where satellites have never been an option and magnetic compasses have never worked.</p>`,
      },
      {
        h2: 'Aiding layers: terrain, vision and magnetics',
        html: `<p>The remaining three approaches do not replace inertial navigation; they bound its drift by supplying occasional absolute fixes:</p>
<ul class="list-disc pl-5 space-y-2">
<li><strong>Terrain-referenced navigation (TRN)</strong> compares a radar or lidar altitude profile with a stored terrain database. It gives solid position updates over rolling terrain at low altitude, but degrades over flat sea or featureless plains.</li>
<li><strong>Visual navigation</strong> tracks camera features to estimate motion (visual-inertial odometry). It is lightweight and works indoors and underground where nothing else does — provided there is light and texture — and it drifts without loop closures or absolute references.</li>
<li><strong>Magnetic anomaly navigation</strong> matches measured geomagnetic fields against maps. It is fully passive and unjammable, but coarse and region-dependent; it serves as a low-rate backup layer rather than a primary source.</li>
</ul>
<p>Each of these feeds updates to the INS filter, resetting accumulated drift while the inertial core carries the solution between fixes.</p>`,
      },
      {
        h2: 'Matching the approach to your outage profile',
        html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>Outages of seconds to a couple of minutes</strong> (urban canyons, brief jamming): a tactical MEMS INS coasts through with negligible error; heavy sensors are unnecessary.</li>
<li><strong>Outages of tens of minutes to hours</strong> (contested airspace, sea crossings): navigation-grade FOG INS is the backbone — bias stability in the hundredths of a degree per hour is what buys the endurance.</li>
<li><strong>No GNSS, ever</strong> (underground, downhole, indoor): gyroscopic north finding for heading, plus dead reckoning or external aiding. A MEMS north finder makes this affordable enough for routine single-point surveying.</li>
<li><strong>Low altitude over mapped terrain</strong>: FOG INS plus terrain-referenced updates.</li>
</ul>
<p>The common thread: the longer and more frequent the outage, the more the architecture converges on a high-grade inertial core, with the other techniques supplying corrections around it.</p>`,
      },
      {
        h2: 'Designing a GNSS-denied architecture',
        html: `<p>There is no single answer to <strong>GPS jamming and signal loss</strong> — there is an error budget, an outage profile and an operating environment, and an architecture that matches them. Explore our <a href="/products/inertial-navigation-systems/" class="text-blue-700 underline">INS / GNSS combined navigation systems</a> to compare the FOG and MEMS options side by side, or share your platform, mission duration and expected outage conditions — our engineers will help you pick the sensor grade and aiding combination that closes the budget.</p>`,
      },
    ],
    faq: [
      {
        q: 'How long can an INS operate without GNSS before position errors grow unacceptable?',
        a: 'It depends almost entirely on gyro grade. With a constant gyro bias, position error grows roughly with the cube of time, so a navigation-grade system with 0.01–0.1 °/h-class gyros holds a useful solution for hours where a consumer MEMS unit drifts out within minutes. The practical answer comes from your own error budget: define the maximum acceptable position error for the mission, then work backward to the bias stability the gyro needs.',
      },
      {
        q: 'Why does heading accuracy matter more than anything else in GNSS-denied dead reckoning?',
        a: 'Because heading error acts on the full distance traveled: a heading error of 0.1° displaces the dead-reckoned position by about 17 m over 10 km, even with a perfect speed measurement. Heading is also the hardest quantity to obtain without satellites — magnetic compasses are distorted by nearby steel and current-carrying structures, which is why gyroscopic north finding is the standard answer underground and near machinery.',
      },
      {
        q: 'Can a MEMS north finder really find true north underground?',
        a: 'Yes. A north finder does not listen for signals; it measures the rotation of the Earth itself, so soil, rock and depth are irrelevant. That is exactly why MEMS north finders such as the LKF-MSN300 are used for mine orientation, oil-well surveying and pipeline work, where GNSS is unavailable and magnetic compasses are unusable near drill strings and ore bodies.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FSI301', href: '/products/lkf-fsi301/', caption: 'FOG/GNSS combined inertial navigation system' },
      { model: 'LKF-MSN300', href: '/products/lkf-msn300/', caption: 'High-precision MEMS north finder' },
    ],
    relatedCategory: { name: 'INS / GNSS Navigation', href: '/products/inertial-navigation-systems/' },
  },
  {
    slug: 'what-is-angle-random-walk',
    title: 'What Is Angle Random Walk (ARW) in IMU Datasheets?',
    description:
      'Angle random walk (ARW) in degrees per root-hour is the white-noise figure on every IMU datasheet. What the unit means, how it differs from bias stability, and how each drives navigation error on different timescales.',
    date: '2026-10-18',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'The noise number that sets your short-term precision',
        html: `<p>On any IMU or gyroscope datasheet, <strong>angle random walk</strong> (ARW) is usually the second number after bias stability — and the most frequently misread one. Quoted in degrees per root-hour (°/√h), it describes the pure white noise at the gyro output: the error that remains no matter how carefully the sensor is calibrated. This guide explains what the ARW unit actually means, how <strong>angle random walk</strong> relates to gyro bias stability, how each one drives navigation error on a different timescale, and how to read the ARW row on a real spec table — using the three accuracy grades of a production FOG as a worked example.</p>`,
      },
      {
        h2: 'What degrees per root-hour actually means',
        html: `<p>ARW is the angular-error equivalent of white noise. If the gyro output noise were perfectly white — uncorrelated from sample to sample — then averaging reduces it in a very specific way: the standard deviation of the accumulated angle error grows with the <strong>square root of time</strong>, not linearly:</p>
<p><strong>σ(t) = ARW × √t</strong> (t in hours)</p>
<p>That square root is where the odd unit comes from, and it has two practical consequences:</p>
<ul class="list-disc pl-5 space-y-2">
<li><strong>Averaging pays diminishing returns.</strong> Doubling the averaging time improves the noise-limited angle by a factor of √2 (about 41%), not 2×.</li>
<li><strong>Short-time behavior is noise-dominated.</strong> Over one second, a 0.005 °/√h gyro contributes roughly 0.005/60 ≈ 0.0001° of noise-induced angle uncertainty — small in isolation, but exactly what an alignment filter has to average out before the navigation solution converges.</li>
</ul>`,
      },
      {
        h2: 'ARW vs bias stability: two different limits',
        html: `<p>ARW and bias stability are often confused because both are quoted in "degrees, hours" units. They describe physically different error processes, and each dominates on a different timescale:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Parameter</th>
      <th class="py-2 pr-4 font-semibold">Angle Random Walk</th>
      <th class="py-2 pr-4 font-semibold">Bias Stability</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Physical origin</td><td class="py-2 pr-4">White noise at the sensor output</td><td class="py-2 pr-4">Slowly varying residual offset</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Units</td><td class="py-2 pr-4">°/√h</td><td class="py-2 pr-4">°/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Attitude error growth</td><td class="py-2 pr-4">Proportional to √t</td><td class="py-2 pr-4">Proportional to t</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">On the Allan curve</td><td class="py-2 pr-4">The −1/2 slope region</td><td class="py-2 pr-4">The flat minimum</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Dominates</td><td class="py-2 pr-4">Short smoothing, alignment convergence, attitude jitter</td><td class="py-2 pr-4">Long unaided navigation drift</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Derivable from the other</td><td class="py-2 pr-4">No — independent processes</td><td class="py-2 pr-4">No</td></tr>
  </tbody>
</table>`,
      },
      {
        h2: 'Where ARW lives on the Allan deviation curve',
        html: `<p>The Allan deviation plot of a stationary gyro output shows both numbers at once. At short cluster times the curve falls with a −1/2 slope: read the value of that sloped line at t = 1 s and you have the ARW. As cluster time grows, the curve flattens and reaches a minimum — that minimum is the bias instability, and the datasheet "bias stability" figure (typically 1σ over a 10 s or 100 s smoothing interval) is taken near the bottom of the curve.</p>
<p>This is also why the two numbers cannot be converted into each other: they are two regions of one error curve, shaped by different physical processes — detector and photon noise on one side, slow drift of the electronics and optical path on the other.</p>`,
      },
      {
        h2: 'How ARW drives error in your system',
        html: `<p>Because the two error terms grow at different rates, which one matters depends on your timescale. A useful rule: <strong>bias error (B × t) equals random-walk error (N × √t) at t = (N/B)² hours</strong> — before that crossover ARW dominates, after it bias does.</p>
<p>Worked example with datasheet values. The <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60 single-axis FOG</a> ships in three accuracy grades — ARW ≤0.02 / ≤0.01 / ≤0.005 °/√h against bias stability ≤0.20 / ≤0.10 / ≤0.05 °/h (1σ, 10 s). For the highest grade:</p>
<ul class="list-disc pl-5 space-y-2">
<li><strong>At 1 second:</strong> noise contributes roughly 0.0001° of angle uncertainty — what the navigation filter averages through during initial alignment.</li>
<li><strong>At 1 hour unaided:</strong> the random-walk term contributes only ≤0.005°, while bias contributes up to ≤0.05° — bias is now the dominant error by an order of magnitude.</li>
<li><strong>Crossover:</strong> (N/B)² = (0.005/0.05)² = 0.01 h ≈ 36 s. Beyond about half a minute, improving bias helps the mission more than improving ARW.</li>
</ul>
<p>For gimbal and antenna stabilization the picture flips: the platform never integrates for minutes, so the <strong>short-term noise</strong> is what appears as line-of-sight jitter — and a lower-ARW grade is worth the premium even at equal bias.</p>`,
      },
      {
        h2: 'How to read the ARW row on a datasheet',
        html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>Check the unit as printed.</strong> °/√h and °/√hr are the same quantity; a plain °/h in an ARW row is a typo and changes the number's meaning entirely.</li>
<li><strong>Read grade columns together.</strong> One model family usually spans several grades. On the FS60 table, ARW and bias stability scale together across grades — if a datasheet pairs a very low ARW with a poor bias (or the reverse) with no explanation, ask for the Allan plot.</li>
<li><strong>Note the test conditions.</strong> ARW is conventionally a room-temperature figure on a stable mount; vibration converts directly into extra noise, so a vibrating platform can easily see several times the datasheet ARW.</li>
<li><strong>Match the number to the job.</strong> For GNSS-aided navigation with long outages, bias stability sets the drift budget. For alignment speed, attitude hold and stabilization loops, ARW sets the noise floor. Compare both against the mission, not just the headline grade.</li>
</ul>`,
      },
      {
        h2: 'Choosing a gyro by its noise numbers',
        html: `<p>ARW tells you how quiet the sensor is; bias stability tells you how far it drifts. Reading them as one curve — noise at short times, drift at long times — turns two cryptic datasheet rows into a concrete error budget for your platform. If you are comparing grades for a stabilization or navigation task, the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60 FOG series</a> documents ARW and bias stability side by side for all three grades, and our <a href="/products/imu/" class="text-blue-700 underline">IMU and north seeker lineup</a> covers the range from tactical MEMS to navigation-grade FOG. Share your error budget and platform profile, and our engineers will help match the grade to the mission.</p>`,
      },
    ],
    faq: [
      {
        q: 'Why is angle random walk quoted per root-hour instead of per hour?',
        a: 'Because the error it describes grows with the square root of time, not linearly. Averaging an angle random walk of N °/√h over t hours leaves N × √t degrees of uncertainty. The √h in the unit encodes that growth law, so the noise contribution at any averaging time can be computed directly.',
      },
      {
        q: 'Can I convert ARW to bias stability (or the other way)?',
        a: 'No. They characterize different, independent error processes: white noise versus slowly varying offset. Two gyros can share the same ARW and differ by an order of magnitude in bias stability. Both appear on the same Allan deviation curve, but in different regions of it.',
      },
      {
        q: 'What ARW value is good enough for my application?',
        a: 'Start from the shortest decision time your system cares about. Stabilization loops and alignment filters operate on the noise floor and reward low ARW directly. For long GNSS-denied navigation, bias stability dominates the drift budget and ARW matters mainly for how fast the solution converges after startup.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis medium-high precision FOG' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },
  {
    slug: 'tactical-vs-navigation-grade-imu',
    title: 'Tactical vs Navigation-Grade IMU: What the Spec Numbers Mean',
    description:
      'Gyro bias stability is the single number that separates tactical-grade from navigation-grade IMUs. How to read the datasheet figures, and how to work backward from a drift budget to the right accuracy class.',
    date: '2026-10-17',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'One number draws the line',
        html: `<p>When engineers compare inertial sensors, the conversation quickly reaches for shorthand: <strong>tactical grade IMU</strong> or <strong>navigation grade IMU</strong>. The line between the two <strong>IMU accuracy classes</strong> is drawn by a single datasheet figure — gyro bias stability, quoted in degrees per hour. A tactical-grade device drifts at roughly 1–10 °/h; a navigation-grade device drifts at 0.01–0.1 °/h. That order-of-magnitude gap decides which platforms each class can serve, and it is the first number to check. This guide explains what the classes actually mean, why bias stability dominates the error budget, and how to work backward from your mission's drift tolerance to the right class of sensor.</p>`,
      },
      {
        h2: 'What separates the two classes',
        html: `<p>Bias stability is not the only difference, but it drives most of the others. A navigation-grade gyro needs a long, precisely wound fiber coil and low-noise optics; a tactical-grade gyro can be a microscopic silicon structure etched by the thousands on a wafer. Everything in the table below follows from that choice of sensing technology:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Parameter</th>
      <th class="py-2 pr-4 font-semibold">Tactical-Grade IMU</th>
      <th class="py-2 pr-4 font-semibold">Navigation-Grade IMU</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Gyro bias stability</td><td class="py-2 pr-4">1–10 °/h</td><td class="py-2 pr-4">0.01–0.1 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Typical technology</td><td class="py-2 pr-4">MEMS vibrating gyro</td><td class="py-2 pr-4">Fiber optic gyroscope (FOG)</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Angle random walk</td><td class="py-2 pr-4">0.1–0.5 °/√h</td><td class="py-2 pr-4">0.005–0.02 °/√h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Typical weight</td><td class="py-2 pr-4">Tens of grams</td><td class="py-2 pr-4">150 g – 3.5 kg</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Power</td><td class="py-2 pr-4">0.5–1.5 W</td><td class="py-2 pr-4">2–10 W</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Shock survival</td><td class="py-2 pr-4">500–1,000 g+</td><td class="py-2 pr-4">Moderate</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Typical platforms</td><td class="py-2 pr-4">Small UAVs, gimbals, munitions</td><td class="py-2 pr-4">Marine INS, long-endurance UAV, GNSS-denied military</td></tr>
  </tbody>
</table>`,
      },
      {
        h2: 'Why bias stability dominates the error budget',
        html: `<p>In a pure-inertial solution, the navigation filter integrates gyro output twice to produce attitude and position. Any residual bias — the constant offset left after the gyro's own noise is averaged out — is integrated along with the real rotation. The consequence is simple and unforgiving: <strong>attitude error grows linearly with time multiplied by bias</strong>.</p>
<p>A gyro with 10 °/h of bias stability that runs unaided for one minute can accumulate up to about 0.17° of attitude error; after ten minutes, 1.7°. A 0.03 °/h FOG running for a full hour accumulates just 0.03°. As the unaided interval stretches from minutes to hours, the two classes stop being comparable — which is why bias stability, not range or bandwidth, is the figure that defines the class.</p>`,
      },
      {
        h2: 'Which class fits which platform',
        html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>Small multirotors and delivery drones.</strong> Continuous GNSS, short missions — a tactical MEMS IMU is the right class, and every gram counts.</li>
<li><strong>Electro-optical gimbals and SatCom-on-the-Move.</strong> Stabilization needs low noise and fast response more than long-term drift performance; tactical MEMS, or a single medium-precision FOG on the critical axis.</li>
<li><strong>Medium and long-endurance fixed-wing UAVs.</strong> Long sorties with periodic GNSS loss call for a FOG-based INS.</li>
<li><strong>Marine vessels and security platforms.</strong> Hours of operation, jamming assumed — navigation-grade FOG INS is the baseline.</li>
</ul>`,
      },
      {
        h2: 'Working backward from a drift budget',
        html: `<p>The practical selection method runs in the opposite direction: estimate what your mission can tolerate, then pick the class that stays inside it. Three questions do the job:</p>
<p><strong>1. How long can you run without GNSS?</strong> Multiply the longest expected unaided interval by the candidate's bias stability to get worst-case attitude drift. If a 10 °/h tactical device exceeds your budget in five minutes, you are shopping for FOG.</p>
<p><strong>2. How much SWaP can you spend?</strong> A micro MEMS unit like the <a href="/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105</a> — ≤10 °/h bias stability, ≤0.5 W, 41.5 × 35.5 × 9.5 mm — fits a hand-launched UAV; with RTK corrections it holds 0.02 m + 1 ppm positioning. A FOG-based unit needs grams and watts the platform may not have.</p>
<p><strong>3. Does one axis carry the requirement?</strong> A single-axis FOG like the <a href="/products/lkf-fs60/" class="text-blue-700 underline">LKF-FS60</a> (bias stability grades from ≤0.20 down to ≤0.05 °/h at 1σ, 150 g) can upgrade the critical axis of an otherwise MEMS system at a fraction of a full FOG IMU's cost.</p>
<p>When the budget demands hours of unaided navigation, a FOG INS such as the <a href="/products/lkf-fsi301/" class="text-blue-700 underline">LKF-FSI301</a> — ≤0.03 °/h bias stability with ≤0.1° secL self north-seeking — is the class that closes the mission.</p>`,
      },
      {
        h2: 'From class to part number',
        html: `<p>Accuracy classes are a language, not a shopping list. Once you know which class your drift budget points to, the remaining datasheet lines — random walk, scale factor, vibration, temperature — narrow the field within that class. If you are mapping a requirement to a specific sensor, our <a href="/products/imu/" class="text-blue-700 underline">IMU and north seeker lineup</a> covers both classes, from 41.5 g-class MEMS units to 0.03 °/h FOG navigation systems, and our engineers can review a drift budget against your platform profile before you commit.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can a MEMS IMU be navigation-grade?',
        a: 'Not in the strict sense. The best current MEMS devices reach tactical-class bias stability with excellent Allan bias instability, but their pure-inertial drift over hours remains far beyond what a navigation-grade FOG achieves. With continuous RTK-aided GNSS, however, a tactical MEMS IMU delivers navigation-quality position — the class distinction applies to unaided performance.',
      },
      {
        q: 'Does the accuracy class still matter if GNSS is always available?',
        a: 'For position, less so — GNSS corrections dominate. It still matters for attitude during outages: jamming, tunnels, foliage and urban canyons all interrupt satellites, and the higher the IMU class, the longer the solution stays trustworthy through the gap.',
      },
      {
        q: 'Which datasheet lines should I actually compare?',
        a: 'Start with gyro bias stability (note the smoothing interval and sigma convention — many datasheets quote 1σ over a 10 s average), then Allan bias instability, angle random walk, and the test conditions behind the numbers — full-temperature figures tell you more about field behavior than room-temperature ones.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'Micro MEMS integrated navigation system' },
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis medium-high precision FOG' },
      { model: 'LKF-FSI301', href: '/products/lkf-fsi301/', caption: 'Fiber optical integrated navigation system' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },
  {
    slug: 'fog-vs-mems-imu',
    title: 'FOG vs MEMS IMU: How to Choose the Right Inertial Sensor',
    description:
      'Fiber optic gyroscopes and MEMS inertial sensors solve the same problem at very different points on the cost-performance curve. A practical framework for choosing between them.',
    date: '2026-10-16',
    readingTime: 6,
    tag: 'Technology',
    sections: [
      {
        h2: 'Two technologies, one decision',
        html: `<p>When engineers specify an inertial measurement unit (IMU), the first decision is almost always the sensing technology: fiber optic gyroscope (FOG) or micro-electro-mechanical system (MEMS). Both measure angular rate on three axes, and both feed the same navigation filters — but they sit at very different points on the trade-off curve between precision, size, power and cost.</p>
<p>Choose wrong, and you either overspend on performance you will never use, or ship a system that drifts in the field. This guide walks through how each technology works, where each excels, and a practical framework for choosing between them.</p>`,
      },
      {
        h2: 'How a fiber optic gyroscope works',
        html: `<p>A FOG measures rotation using the <strong>Sagnac effect</strong>: light from a source travels in both directions around a coil of polarization-maintaining fiber, and rotation of the coil shifts the interference pattern between the two counter-propagating beams. The shift is proportional to angular velocity — measured optically, with no moving parts.</p>
<p>Because there is no spinning rotor or vibrating structure, a FOG is a truly solid-state sensor: nothing wears out, performance is largely insensitive to vibration and mounting orientation, and long-term bias stability is excellent. Modern FOGs use thin polarization-maintaining fiber (135 μm or less) to shrink the coil, which is why navigation-grade performance now fits in surprisingly compact packages.</p>`,
      },
      {
        h2: 'How a MEMS gyroscope works',
        html: `<p>A MEMS gyroscope instead measures the <strong>Coriolis force</strong> acting on a microscopic vibrating structure. The sensing element is etched from silicon in wafer batches, which makes MEMS devices small, light, low-power and inexpensive at volume.</p>
<p>Precision has improved dramatically over the past decade — tactical-grade MEMS gyros now reach bias stability figures that were reserved for FOGs fifteen years ago, and their mechanical robustness (surviving shocks above 1,000 g) opens applications no optical sensor can touch. But at the high-accuracy end, physics still favors the optical approach.</p>`,
      },
      {
        h2: 'Head-to-head comparison',
        html: `<p>Representative figures for current production devices in each class:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Parameter</th>
      <th class="py-2 pr-4 font-semibold">FOG IMU</th>
      <th class="py-2 pr-4 font-semibold">MEMS IMU</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Gyro bias stability</td><td class="py-2 pr-4">0.01–0.1 °/h</td><td class="py-2 pr-4">1–10 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Typical weight</td><td class="py-2 pr-4">150 g – 3.5 kg</td><td class="py-2 pr-4">50 g class</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Power</td><td class="py-2 pr-4">2–10 W</td><td class="py-2 pr-4">0.5–1.5 W</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Shock survival</td><td class="py-2 pr-4">Moderate</td><td class="py-2 pr-4">1,000 g+</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Service life</td><td class="py-2 pr-4">20+ years, no wear-out</td><td class="py-2 pr-4">Long, degrades with vibration dose</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Relative cost</td><td class="py-2 pr-4">Higher</td><td class="py-2 pr-4">Lower</td></tr>
  </tbody>
</table>`,
      },
      {
        h2: 'Where a FOG wins',
        html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>Navigation-grade accuracy.</strong> Bias stability at the 0.05 °/h level keeps dead-reckoning error acceptable over long GNSS-denied stretches.</li>
<li><strong>Long missions without GNSS.</strong> The slower the drift, the longer the platform can operate between absolute position fixes.</li>
<li><strong>Vibration-heavy optical platforms.</strong> No moving mass means no vibration-rectified error on gimbal-stabilized payloads.</li>
<li><strong>Long service life.</strong> Nothing wears out — important for systems expected to stay in service for decades.</li>
</ul>`,
      },
      {
        h2: 'Where a MEMS wins',
        html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>SWaP-constrained platforms.</strong> Small UAVs, gimbals and handheld systems where every gram and milliamp matters.</li>
<li><strong>Battery-powered systems.</strong> Sub-watt power budgets that a FOG cannot meet.</li>
<li><strong>High-shock environments.</strong> Munitions, launchers and ejection scenarios in excess of 1,000 g.</li>
<li><strong>Cost-sensitive volume production.</strong> When a few degrees per hour is genuinely good enough.</li>
</ul>`,
      },
      {
        h2: 'A practical decision framework',
        html: `<p>Three questions settle most selections:</p>
<p><strong>1. What drift can your mission tolerate?</strong> Estimate the dead-reckoning error budget over the longest GNSS-denied segment. If a tactical MEMS IMU (around 10 °/h bias stability) drifts beyond it, you are in FOG territory.</p>
<p><strong>2. What size, weight and power do you have?</strong> A FOG needs more of all three. If your platform cannot afford 2 W or a 150 g-class sensor, MEMS decides itself.</p>
<p><strong>3. What is the environment?</strong> Sustained high shock favors MEMS; sustained vibration with a demanding stability budget favors FOG.</p>
<p>For example, a medium-precision FOG with 0.05 °/h bias stability suits electro-optical pods, flight control and platform stabilization — see our <a href="/products/lkf-fs60/" class="text-blue-700 underline">single-axis FOG LKF-FS60</a>. A GNSS-aided tactical MEMS IMU at the 10 °/h class fits small UAV navigation — see the <a href="/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105 integrated navigation system</a>.</p>`,
      },
    ],
    faq: [
      {
        q: 'Can MEMS replace FOG in navigation systems?',
        a: 'With RTK-aided GNSS and short GNSS-denied segments, tactical MEMS IMUs handle many navigation tasks that previously required FOG. For long pure-inertial stretches or navigation-grade accuracy, FOG remains the default choice.',
      },
      {
        q: 'Are fiber optic gyroscopes affected by magnetic fields?',
        a: 'FOGs have no magnetically sensitive moving mass, and their magnetic sensitivity is typically specified below 0.5 °/h/G — negligible for most platforms.',
      },
      {
        q: 'What does "bias stability" mean?',
        a: 'It is the residual constant offset in the gyro output after averaging out noise, usually quoted in degrees per hour at 1σ over a 10 s or 100 s smoothing interval. It is the primary factor that determines how fast a pure-inertial solution drifts.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis medium-high precision FOG' },
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'Micro MEMS integrated navigation system' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
    zh: {
      title: '光纤陀螺 vs MEMS IMU：如何选择合适的惯性传感器',
      description: '光纤陀螺与 MEMS 惯性传感器在精度、体积、功耗与成本的权衡曲线上处于完全不同的位置。本文给出一套实用的选型框架。',
      sections: [
        {
          h2: '两种技术，一个决策',
          html: `<p>工程师在选型惯性测量单元（IMU）时，第一个决策几乎总是敏感技术路线：光纤陀螺（FOG）还是微机电系统（MEMS）。两者都测量三轴角速度，都为相同的导航滤波器提供数据——但它们在精度、体积、功耗与成本的权衡曲线上处于完全不同的位置。</p>
<p>选错了，你要么为永远用不到的性能多花成本，要么让系统在现场使用中漂移超差。本文介绍两种技术的工作原理、各自的优势场景，以及一套实用的选型框架。</p>`,
        },
        {
          h2: '光纤陀螺的工作原理',
          html: `<p>FOG 基于<strong>萨格纳克效应（Sagnac effect）</strong>测量旋转：光源发出的光沿保偏光纤线圈双向传播，线圈旋转会使两束反向传播光的干涉条纹发生偏移，偏移量与角速度成正比——以光学方式测量，没有任何运动部件。</p>
<p>由于没有旋转转子或振动结构，FOG 是真正的固态传感器：无磨损、性能对振动和安装方位不敏感、长期零偏稳定性优异。现代 FOG 采用细径保偏光纤（135 μm 及以下）缩小线圈体积，这也是导航级性能如今能装进紧凑封装的原因。</p>`,
        },
        {
          h2: 'MEMS 陀螺的工作原理',
          html: `<p>MEMS 陀螺则通过测量作用于微型振动结构上的<strong>科里奥利力</strong>来感知旋转。敏感元件以晶圆批量工艺从硅片上刻蚀而来，因此 MEMS 器件体积小、重量轻、功耗低、批量成本低。</p>
<p>过去十年 MEMS 精度大幅提升——战术级 MEMS 陀螺的零偏稳定性已达到十五年前 FOG 的水平，其机械鲁棒性（可承受 1,000 g 以上冲击）更是打开了光学传感器无法进入的应用。但在高精度端，物理规律仍偏向光学方案。</p>`,
        },
        {
          h2: '正面对比',
          html: `<p>两类现役器件的代表性指标：</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">参数</th>
      <th class="py-2 pr-4 font-semibold">FOG IMU</th>
      <th class="py-2 pr-4 font-semibold">MEMS IMU</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">陀螺零偏稳定性</td><td class="py-2 pr-4">0.01–0.1 °/h</td><td class="py-2 pr-4">1–10 °/h</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">典型重量</td><td class="py-2 pr-4">150 g – 3.5 kg</td><td class="py-2 pr-4">50 g 级</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">功耗</td><td class="py-2 pr-4">2–10 W</td><td class="py-2 pr-4">0.5–1.5 W</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">抗冲击</td><td class="py-2 pr-4">中等</td><td class="py-2 pr-4">1,000 g+</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">使用寿命</td><td class="py-2 pr-4">20 年以上，无磨损</td><td class="py-2 pr-4">较长，随振动剂量退化</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">相对成本</td><td class="py-2 pr-4">较高</td><td class="py-2 pr-4">较低</td></tr>
  </tbody>
</table>`,
        },
        {
          h2: 'FOG 的优势场景',
          html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>导航级精度。</strong>0.05 °/h 级零偏稳定性让长距离 GNSS 拒止段的航位推算误差保持在可接受范围。</li>
<li><strong>无 GNSS 长航时任务。</strong>漂移越慢，两次绝对位置修正之间的作业时间越长。</li>
<li><strong>强振动光学平台。</strong>无运动质量，稳定云台载荷上不存在振动整流误差。</li>
<li><strong>长服役寿命。</strong>无磨损——对需要服役数十年的系统尤为重要。</li>
</ul>`,
        },
        {
          h2: 'MEMS 的优势场景',
          html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>SWaP 受限平台。</strong>小型无人机、吊舱与手持系统——每一克、每一毫安都很关键。</li>
<li><strong>电池供电系统。</strong>FOG 无法满足的亚瓦级功耗预算。</li>
<li><strong>高冲击环境。</strong>弹药、发射装置与弹射等超过 1,000 g 的场景。</li>
<li><strong>成本敏感的批量生产。</strong>当每小时几度确实够用时。</li>
</ul>`,
        },
        {
          h2: '实用选型框架',
          html: `<p>三个问题可以解决大多数选型：</p>
<p><strong>1. 你的任务能容忍多大漂移？</strong>估算最长 GNSS 拒止段的航位推算误差预算。如果战术级 MEMS IMU（约 10 °/h 零偏稳定性）的漂移超出预算，就需要 FOG。</p>
<p><strong>2. 你有多少体积、重量和功耗？</strong>FOG 三项需求都更高。如果平台承受不了 2 W 或 150 g 级传感器，MEMS 是必然选择。</p>
<p><strong>3. 环境如何？</strong>持续高冲击偏向 MEMS；稳定预算苛刻的持续振动环境偏向 FOG。</p>
<p>例如：0.05 °/h 零偏稳定性的中精度 FOG 适合光电吊舱、飞行控制与平台稳定——见我们的<a href="/zh/products/lkf-fs60/" class="text-blue-700 underline">单轴 FOG LKF-FS60</a>；10 °/h 级 GNSS 辅助战术 MEMS IMU 适合小型无人机导航——见 <a href="/zh/products/lkf-msu105/" class="text-blue-700 underline">LKF-MSU105 组合导航系统</a>。</p>`,
        },
      ],
      faq: [
        {
          q: 'MEMS 能在导航系统中取代 FOG 吗？',
          a: '在 RTK 辅助 GNSS、GNSS 拒止段较短的条件下，战术级 MEMS IMU 可以胜任许多过去需要 FOG 的导航任务。但对于长纯惯导航段或导航级精度要求，FOG 仍是默认选择。',
        },
        {
          q: '光纤陀螺会受磁场影响吗？',
          a: 'FOG 没有对磁场敏感的运动质量，其磁场敏感度通常标定为低于 0.5 °/h/G——对大多数平台可以忽略。',
        },
        {
          q: '"零偏稳定性"是什么意思？',
          a: '它是陀螺输出在噪声平均后的残余常值偏移，通常以 1σ、10 s 或 100 s 平滑区间下的每小时度数表示。它决定了纯惯导解算漂移速度，是首要指标。',
        },
      ],
      caption: '单轴中高精度光纤陀螺仪',
    },
  },
  {
    slug: 'how-fiber-optic-gyroscope-works',
    title: 'How a Fiber Optic Gyroscope Works: From Sagnac Effect to Navigation-Grade Sensing',
    description:
      'The physics and engineering behind fiber optic gyroscopes: the Sagnac effect, the optical readout chain, why thin polarization-maintaining fiber matters, and what bias stability really tells you.',
    date: '2026-10-16',
    readingTime: 7,
    tag: 'Technology',
    sections: [
      {
        h2: 'Measuring rotation with light',
        html: `<p>A fiber optic gyroscope (FOG) answers a deceptively simple question — "is this platform rotating, and how fast?" — using nothing but light and physics. No spinning rotor, no vibrating proof mass, no bearings. Understanding how it achieves navigation-grade accuracy from a coil of optical fiber explains both why FOGs dominate high-precision inertial navigation and why they keep getting smaller.</p>`,
      },
      {
        h2: 'The Sagnac effect',
        html: `<p>The principle was demonstrated by Georges Sagnac in 1913. Split a beam of light and send both halves around a closed loop in opposite directions, then rotate the loop: the beam travelling "with" the rotation covers its path in slightly more time than the beam travelling "against" it. The resulting phase difference between the two beams is proportional to the rotation rate.</p>
<p>In a FOG, the loop is a coil of polarization-maintaining (PM) fiber — often hundreds of meters or kilometers of it, wound into a compact package. More fiber length means more accumulated phase shift, which is why coil design is central to FOG performance.</p>`,
      },
      {
        h2: 'The optical readout chain',
        html: `<p>A complete FOG is an integrated optical system with five key elements:</p>
<ul class="list-disc pl-5 space-y-2">
<li><strong>Light source</strong> — typically a superluminescent diode (SLD) or fiber source, chosen for its short coherence length and low phase noise.</li>
<li><strong>Source coupler</strong> — splits the light into the two counter-propagating waves.</li>
<li><strong>PM fiber coil</strong> — the sensing element, where the Sagnac phase shift accumulates.</li>
<li><strong>Integrated optics modulator (Y-junction / MIOC)</strong> — applies a phase modulation bias and closes the control loop, converting the tiny Sagnac signal into a measurable, linear output.</li>
<li><strong>Detector and transimpedance amplifier</strong> — converts the returning interference signal into a digital reading.</li>
</ul>
<p>Every element must preserve polarization and minimize back-reflection, which is why FOG manufacturers tend to produce their own fiber, couplers and integrated optics in-house rather than sourcing them like commodity parts.</p>`,
      },
      {
        h2: 'Why thin fiber matters',
        html: `<p>The industry trend over the last decade has been toward thinner polarization-maintaining fiber — 135 μm and below, versus the classical 250 μm cladding. Thinner fiber allows more turns in the same coil volume, which directly increases the Sagnac sensitivity, while reducing the coil mass that would otherwise limit dynamic performance.</p>
<p>Producing reliable thin PM fiber at volume requires proprietary coating and winding processes; it is one of the main technical barriers between assemblers and true FOG manufacturers.</p>`,
      },
      {
        h2: 'What "bias stability" really measures',
        html: `<p>The single most important datasheet number for a FOG is <strong>bias stability</strong>, usually quoted in degrees per hour at 1σ over a 10 s or 100 s smoothing interval. It represents how much the gyro's zero point wanders after all noise is averaged out — and therefore how fast a pure-inertial solution drifts.</p>
<p>Practical reference points: industrial-grade FOGs sit around 0.2–1 °/h; medium-high precision devices reach 0.05–0.1 °/h; navigation-grade instruments reach 0.01 °/h or below. Each order of magnitude typically expands the range of missions the sensor can support.</p>`,
      },
      {
        h2: 'Why engineers choose FOG',
        html: `<ul class="list-disc pl-5 space-y-2">
<li>No moving parts — nothing to wear out or mechanically fatigue.</li>
<li>Instant start-up compared with spinning-mass gyroscopes.</li>
<li>Insensitivity to magnetic fields and acceleration (no g-sensitivity from moving mass).</li>
<li>Excellent scale-factor linearity across the full dynamic range.</li>
</ul>
<p>These properties are why FOGs remain the default choice for electro-optical payloads, platform stabilization, surveying systems and any application where navigation must survive without GNSS.</p>`,
      },
    ],
    faq: [
      {
        q: 'Why does a FOG need such a long fiber coil?',
        a: 'The Sagnac phase shift is proportional to the enclosed area of the light path. More fiber turns mean more area and higher sensitivity, which is why coil design (fiber length, diameter and winding precision) defines the accuracy class of the instrument.',
      },
      {
        q: 'What limits FOG accuracy?',
        a: 'The main limits are shot noise at the detector, polarization crosstalk in the coil, and small time-varying errors in the electronics. These are all engineering-managed rather than fundamental — which is why bias stability keeps improving with each generation of fiber and electronics.',
      },
      {
        q: 'Do FOGs wear out?',
        a: 'No. A FOG has no bearings or moving mass, so there is no mechanical wear mechanism. Long-term drift comes from component aging, which is characterized at calibration and compensated in the navigation algorithm.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-FS60', href: '/products/lkf-fs60/', caption: 'Single-axis medium-high precision FOG' },
      { model: 'LKF-FSI301', href: '/products/lkf-fsi301/', caption: 'Fiber optical integrated navigation system' },
    ],
    relatedCategory: { name: 'Fiber Optic Gyroscopes', href: '/products/fog-gyroscopes/' },
  },
  {
    slug: 'north-seeker-vs-gnss-heading',
    title: 'North Seeker vs GNSS Heading: When GPS Isn\'t Enough',
    description:
      'GNSS dual-antenna heading and gyroscopic north seeking solve the same problem with opposite failure modes. A practical comparison for platform engineers choosing between them.',
    date: '2026-10-16',
    readingTime: 6,
    tag: 'Application',
    sections: [
      {
        h2: 'Heading is harder than position',
        html: `<p>Modern GNSS receivers give you position to within centimeters — but heading is a different story. A single antenna tells you where you are, not which way you are pointing. For platform orientation, weapon-line-of-sight stabilization, antenna pointing or drilling orientation, you need true heading — and the two dominant ways to get it, GNSS dual-antenna systems and gyroscopic north seekers, fail in exactly opposite conditions.</p>`,
      },
      {
        h2: 'How GNSS dual-antenna heading works',
        html: `<p>A dual-antenna GNSS receiver measures the carrier-phase difference between two antennas separated by a known baseline, and derives heading from that vector. Performance depends on baseline length and sky visibility: with a clean sky and a meter-class baseline, heading accuracy of 0.1–0.2° is achievable, and RTK corrections tighten position to centimeters.</p>
<p>The failure modes follow directly: blocked or reflected satellite signals (urban canyons, tree canopy, mines, tunnels), multipath around large metal structures, and — critically — <strong>jamming and spoofing</strong>, which are no longer hypothetical in many operating regions.</p>`,
      },
      {
        h2: 'How a gyroscopic north seeker works',
        html: `<p>A MEMS north seeker measures the component of <strong>Earth\'s rotation</strong> sensed by its gyroscopes. Because the planet rotates at a known rate (15.04°/h), a gyroscope on a stationary platform can determine true north from that signal alone — no satellites, no baseline, no external infrastructure. High-precision MEMS north seekers reach 0.1–0.5° (1σ) heading accuracy while stationary, and maintain orientation through short GNSS-denied periods via inertial propagation.</p>
<p>The limitation is the mirror image: a north seeker determines orientation, not position, and its accuracy applies when the platform is relatively static or moving slowly. Long-duration mobile operation still needs GNSS or another absolute reference for position.</p>`,
      },
      {
        h2: 'Head-to-head comparison',
        html: `<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-gray-300 text-left">
      <th class="py-2 pr-4 font-semibold">Parameter</th>
      <th class="py-2 pr-4 font-semibold">GNSS Dual-Antenna</th>
      <th class="py-2 pr-4 font-semibold">MEMS North Seeker</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Heading source</td><td class="py-2 pr-4">Satellite carrier phase</td><td class="py-2 pr-4">Earth rotation (gyroscopic)</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Typical accuracy</td><td class="py-2 pr-4">0.1–0.2° (clean sky)</td><td class="py-2 pr-4">0.1–0.5° (1σ, static)</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Works indoors / underground</td><td class="py-2 pr-4">No</td><td class="py-2 pr-4">Yes (static)</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Jamming / spoofing immunity</td><td class="py-2 pr-4">None</td><td class="py-2 pr-4">Immune</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Moving platform</td><td class="py-2 pr-4">Yes (continuous)</td><td class="py-2 pr-4">Static / low dynamics</td></tr>
    <tr class="border-b border-gray-200"><td class="py-2 pr-4">Position</td><td class="py-2 pr-4">Yes (cm with RTK)</td><td class="py-2 pr-4">No (heading only)</td></tr>
  </tbody>
</table>`,
      },
      {
        h2: 'In practice: the two work together',
        html: `<p>In most real systems the answer is not either/or — it is a hybrid. A typical architecture uses a MEMS integrated navigation system (gyroscope + accelerometer + GNSS) for continuous position and attitude, with a north-seeking mode for initial alignment before the platform moves, and pure-inertial propagation through short GNSS outages.</p>
<p>This is exactly how modern MEMS-based navigation units are designed: the GNSS receiver provides absolute position and heading corrections when available, while the inertial sensors bridge the gaps — in tunnels, under bridges, in valleys, and in jammed environments.</p>`,
      },
      {
        h2: 'Choosing for your application',
        html: `<ul class="list-disc pl-5 space-y-2">
<li><strong>Mining, tunnels, drilling orientation.</strong> No sky, no GNSS — a north seeker (or a navigation unit with north-seeking mode) is the only option.</li>
<li><strong>Antenna and payload stabilization.</strong> Jamming immunity and gimbal-mounted sensors favor inertial heading.</li>
<li><strong>Open-sky vehicles with continuous GNSS.</strong> Dual-antenna GNSS heading is simple and effective — paired with a MEMS IMU for attitude continuity.</li>
<li><strong>Military and security platforms.</strong> Assume GNSS will be denied at some point; inertial north-finding is the resilient baseline.</li>
</ul>`,
      },
    ],
    faq: [
      {
        q: 'Does a MEMS north seeker work indoors?',
        a: 'Yes — when stationary. It senses Earth\'s rotation, which is present everywhere. That is why north seekers are used in mines, tunnels and indoor surveying where satellites cannot reach.',
      },
      {
        q: 'What does "secL" mean in heading accuracy?',
        a: 'It is the secant of the local latitude. Gyroscopic north-finding accuracy degrades toward the poles because the vertical component of Earth\'s rotation shrinks; at mid latitudes the effect is modest.',
      },
      {
        q: 'Can a north seeker replace GNSS completely?',
        a: 'For heading, yes — it is fully independent of satellites. For position, no: a north seeker determines orientation only. Practical systems combine both, using inertial sensors to bridge GNSS outages.',
      },
    ],
    relatedProducts: [
      { model: 'LKF-MSN300', href: '/products/lkf-msn300/', caption: 'High-precision MEMS north seeker' },
      { model: 'LKF-MSU105', href: '/products/lkf-msu105/', caption: 'Micro MEMS integrated navigation system' },
    ],
    relatedCategory: { name: 'IMU & North Seekers', href: '/products/imu/' },
  },
];

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
