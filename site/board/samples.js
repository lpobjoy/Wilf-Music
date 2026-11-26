/* Ready-made samples for the timeline's sample tracks. Nothing here is a recording:
   each sample is a short pattern that the board's own instruments play.
   Drum patterns: one string per drum, 16 characters a bar, x = hit.
     k kick, s snare, h hat, o open hat, c clap, t tom, i tick
   Tune patterns: one string per voice, 16 characters a bar, a digit = that step of the scale, . = rest.
   inst: 1 Bell, 2 Pluck, 3 Glow, 4 Buzz, 5 Piano, 6 Deep bass, 7 Organ. oct: 0 low, 1 middle, 2 high. */
window.Samples = {
  cats: [
    { id: 'drums', name: 'Drums', color: '#ff8a5c' },
    { id: 'bass', name: 'Bass', color: '#5fd4c4' },
    { id: 'keys', name: 'Keys', color: '#7aa7ff' },
    { id: 'lead', name: 'Lead', color: '#ffd166' },
    { id: 'pads', name: 'Pads', color: '#b79cff' },
    { id: 'fx', name: 'Effects', color: '#ff7eb6' }
  ],
  list: [
    { id: 'd_four', name: 'Four to the floor', cat: 'drums', bars: 1, d: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.' } },
    { id: 'd_break', name: 'Breakbeat', cat: 'drums', bars: 1, d: { k: 'x.....x...x.....', s: '....x..x.x..x...', h: 'x.x.x.x.x.x.x.x.' } },
    { id: 'd_two', name: 'Two-step', cat: 'drums', bars: 1, d: { k: 'x..x..x...x.....', s: '....x.......x...', h: '..x...x...x..x..' } },
    { id: 'd_big', name: 'Big beat', cat: 'drums', bars: 1, kit: 1, d: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x...x...x...x...' } },
    { id: 'd_toy', name: 'Toy beat', cat: 'drums', bars: 1, kit: 2, d: { k: 'x..x..x.x..x..x.', s: '....x.......x...', i: 'x.x.x.x.x.x.x.x.' } },
    { id: 'd_kick', name: 'Kick only', cat: 'drums', bars: 1, d: { k: 'x...x...x...x...' } },
    { id: 'd_hats', name: 'Hats', cat: 'drums', bars: 1, d: { h: 'x.xxx.xxx.xxx.xx', o: '......x.......x.' } },
    { id: 'd_fill', name: 'Drum fill', cat: 'drums', bars: 1, d: { k: 'x...............', t: 'x..x..x.x.......', s: '........x.x.xxxx' } },
    { id: 'd_claps', name: 'Clap build', cat: 'drums', bars: 1, d: { c: 'x...x...x.x.xxxx' } },

    { id: 'b_sub', name: 'Sub bass', cat: 'bass', bars: 1, inst: 6, oct: 1, lines: ['0...0...0...0...'] },
    { id: 'b_acid', name: 'Acid line', cat: 'bass', bars: 1, inst: 4, oct: 1, lines: ['0.0.3.0.5.0.3.7.'] },
    { id: 'b_off', name: 'Off-beat bass', cat: 'bass', bars: 1, inst: 6, oct: 1, lines: ['..0...0...0...0.'] },
    { id: 'b_walk', name: 'Walking bass', cat: 'bass', bars: 1, inst: 6, oct: 1, lines: ['0..2..4.5..4..2.'] },
    { id: 'b_oct', name: 'Octave bass', cat: 'bass', bars: 1, inst: 4, oct: 1, lines: ['0.5.0.5.0.5.0.5.'] },
    { id: 'b_roll', name: 'Rolling bass', cat: 'bass', bars: 2, inst: 6, oct: 1, lines: ['0.0.0.0.3.3.3.3.4.4.4.4.2.2.2.2.'] },

    { id: 'k_stabs', name: 'Piano stabs', cat: 'keys', bars: 1, inst: 5, oct: 2, lines: ['0.....0...0.....', '2.....2...2.....', '4.....4...4.....'] },
    { id: 'k_arpup', name: 'Arp up', cat: 'keys', bars: 1, inst: 2, oct: 2, lines: ['0246024602460246'] },
    { id: 'k_arpdn', name: 'Arp down', cat: 'keys', bars: 1, inst: 2, oct: 2, lines: ['6420642064206420'] },
    { id: 'k_bell', name: 'Bell tune', cat: 'keys', bars: 1, inst: 1, oct: 2, lines: ['4...6.5.4...2.0.'] },
    { id: 'k_organ', name: 'Organ riff', cat: 'keys', bars: 1, inst: 7, oct: 2, lines: ['0.0.2.0.4.0.2.0.'] },
    { id: 'k_rave', name: 'Rave stabs', cat: 'keys', bars: 1, inst: 4, oct: 2, lines: ['0..0..0.0..0..0.', '2..2..2.2..2..2.', '4..4..4.4..4..4.'] },

    { id: 'l_hook', name: 'Lead hook', cat: 'lead', bars: 2, inst: 2, oct: 2, lines: ['4.4.6.4.7...6...4.4.6.4.2...0...'] },
    { id: 'l_call', name: 'Call', cat: 'lead', bars: 1, inst: 1, oct: 2, lines: ['7..6..4.........'] },
    { id: 'l_answer', name: 'Answer', cat: 'lead', bars: 1, inst: 1, oct: 2, lines: ['........2..4..0.'] },
    { id: 'l_trill', name: 'Trill', cat: 'lead', bars: 1, inst: 2, oct: 2, lines: ['7.6.7.6.7.6.7.6.'] },

    { id: 'p_warm', name: 'Warm pad', cat: 'pads', bars: 2, inst: 3, oct: 1, att: 0.2, fade: 2.5, lines: ['0...............3...............', '2...............5...............', '4...............7...............'] },
    { id: 'p_high', name: 'High pad', cat: 'pads', bars: 2, inst: 7, oct: 2, att: 0.3, fade: 2.5, lines: ['4...............2...............', '7...............5...............'] },

    { id: 'fx_riser', name: 'Riser', cat: 'fx', bars: 1, fx: 'riser' },
    { id: 'fx_long', name: 'Long riser', cat: 'fx', bars: 2, fx: 'riser' },
    { id: 'fx_crash', name: 'Crash', cat: 'fx', bars: 1, fx: 'crash' },
    { id: 'fx_sweep', name: 'Sweep down', cat: 'fx', bars: 1, fx: 'sweep' },
    { id: 'fx_siren', name: 'Siren', cat: 'fx', bars: 1, fx: 'siren' },
    { id: 'fx_zap', name: 'Zap', cat: 'fx', bars: 1, fx: 'zap' },
    { id: 'fx_laser', name: 'Laser', cat: 'fx', bars: 1, fx: 'laser' },
    { id: 'fx_boom', name: 'Boom', cat: 'fx', bars: 1, fx: 'boom' }
  ]
};
