const u = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?w=${w}&auto=format&fit=crop&q=80`;

export const IMG = {
  // Founder — local asset
  joel: '/assets/joel-gue-doua.png',

  // Hero / editorial portraits
  heroMain: u('photo-1604881991720-f91add269bed', 1800),
  heroAlt:  u('photo-1531123897727-8f129e1688ce', 1800),
  heroDark: u('photo-1492288991661-058aa541ff43', 1800),

  // Portfolio
  p1:  u('photo-1539571696357-5a69c17a67c6', 1000),
  p2:  u('photo-1583394838336-acd977736f90', 1000),
  p3:  u('photo-1542038784456-1ea8e935640e', 1000),
  p4:  u('photo-1488161628813-04466f872be2', 1000),
  p5:  u('photo-1620207418302-439b387441b0', 1000),
  p6:  u('photo-1517841905240-472988babdf9', 1000),
  p7:  u('photo-1496440737103-cd596325d314', 1000),
  p8:  u('photo-1521577352947-9bb58764b69a', 1000),
  p9:  u('photo-1508214751196-bcfd4ca60f91', 1000),
  p10: u('photo-1607746882042-944635dfe10e', 1000),
  p11: u('photo-1502323777036-f29e3972d82f', 1000),
  p12: u('photo-1559548331-f9cb98280344', 1000),

  // Mode / fashion
  mode1: u('photo-1606863835293-7c4bcf3acc15', 1000),
  mode2: u('photo-1581338834647-b0fb40704e21', 1000),
  mode3: u('photo-1620912189865-1ad2c0cce8b3', 1000),

  // Studio / behind the scenes
  studio1: u('photo-1492691527719-9d1e07e534b4', 1200),
  studio2: u('photo-1554941426-ad13eda3b6f0', 1200),
  studio3: u('photo-1452860606245-08befc0ff44b', 1200),
  studio4: u('photo-1542038784456-1ea8e935640e', 1200),

  // Team / classroom
  team1: u('photo-1573497019418-b400bb3ab074', 1200),
  team2: u('photo-1531545514256-b1400bc00f31', 1200),
  team3: u('photo-1605497788044-5a32c7078486', 1200),

  // Books / reading
  ebook1: u('photo-1544716278-ca5e3f4abd8c', 1000),
  ebook2: u('photo-1456513080510-7bf3a84b82f8', 1000),
  ebook3: u('photo-1481627834876-b7833e8f5570', 1000),

  // Equipment
  gear1: u('photo-1502920917128-1aa500764cbd', 1200),
  gear2: u('photo-1606983340126-99ab4feaa64a', 1200),
};
