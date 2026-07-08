-- Real Guard Safe — seed data (existing catalogue, transcribed from src/data/products.js).
-- Run AFTER schema.sql. Safe to re-run: existing codes are skipped, never overwritten,
-- so edits made later from the admin panel are never clobbered.

insert into public.products (code, name, type, capacity, price, feature, image_url, image_note, specs, is_custom, display_order, is_published)
values
('RG01','Electronic Safe','Electronic','16.5 L',10620,
 'Compact home & hotel safe. Digital keypad with master + user codes.',
 '/images/RG01.jpg', null,
 '{"outer":"228 × 305 × 254 mm (9 × 12 × 10 in)","innerWall":"222 × 298 × 190 mm","doorPassage":"152 × 210 mm","weight":"11 kg","volume":"16.5 L","lock":"Electronic — master + user code","accessories":"Operating Instruction · 1 Shelf · LED Lighting · Matting · Fixing Hardware · 2 Key Hooks · 4× AA Battery · 2 Shooting Bolts · Adaptor for External Power Supply","warranty":"1 year on lock-set; 5 years available on selected variants"}'::jsonb,
 false, 1, true),
('RG03','Electronic Safe with Key','Electronic with Key','32 L',17530,
 'Mid-size dual-locking safe. Electronic keypad + inner mechanical key.',
 '/images/RG03.jpg', null,
 '{"outer":"254 × 406 × 381 mm (10 × 16 × 15 in)","innerWall":"247 × 400 × 318 mm","doorPassage":"190 × 311 mm","weight":"19 kg","volume":"32 L","lock":"Electronic + inner key (dual locking)","accessories":"1 Shelf · LED Lighting · Matting · Fixing Hardware · 2 Key Hooks · 4× AA Battery · 2 Shooting Bolts · Key Set 1 & 2 · External Power Adaptor","warranty":"5-year warranty on electronic mechanism"}'::jsonb,
 false, 2, true),
('RG05','Fire-Resistant Safe','Fire Resistant','47 L',28202,
 'Fire-resistant inner chamber + electronic & key dual locking. Office/jewellery grade.',
 '/images/RG05.jpg', 'Photo similar to RG05 — final swap pending.',
 '{"outer":"305 × 457 × 457 mm (12 × 16 × 18 in)","innerWall":"301 × 402 × 394 mm","innerFR":"235 × 335 × 280 mm","weight":"60.5 kg","volume":"47 L (28 L fire-resistant inner)","lock":"Electronic + inner key + fire-resistant chamber","accessories":"1 Shelf · LED Lighting · Matting · Fixing Hardware · 2 Key Hooks · 4× AA Battery · 2 Shooting Bolts · Key Set · External Power Adaptor","warranty":"5-year warranty on electronic mechanism"}'::jsonb,
 false, 3, true),
('RG08','Tall Electronic Safe with Key','Electronic with Key','118 L',37170,
 'Tall format with multi-shelf interior. Premium for office cash & documents.',
 '/images/RG08.jpg', null,
 '{"outer":"762 × 457 × 457 mm (30 × 18 × 18 in)","innerWall":"758 × 453 × 394 mm","innerFR":"686 × 381 × 362 mm","weight":"62 kg","volume":"118 L · 95 L fire-resistant variant","lock":"Electronic + inner key (dual locking)","accessories":"2 Shelves · LED Lighting · Matting · Fixing Hardware · 2 Key Hooks · 4× AA Battery · 4 Shooting Bolts · Key Set 1 & 2 · External Power Adaptor","warranty":"5-year warranty on electronic mechanism"}'::jsonb,
 false, 4, true),
('RG09','Large Electronic Safe with Key','Electronic with Key','147 L',49500,
 'Largest standard model. Multi-shelf, ideal for institutional & retail.',
 '/images/RG09.jpg', null,
 '{"outer":"914 × 508 × 508 mm (36 × 20 × 20 in)","innerWall":"908 × 502 × 432 mm","innerFR":"812 × 432 × 361 mm","weight":"78 kg","volume":"147 L · 203 L cabinet outer","lock":"Electronic + inner key (dual locking)","accessories":"3 Shelves · LED Lighting · Matting · Fixing Hardware · 2 Key Hooks · 4× AA Battery · 8 Shooting Bolts · Key Set 1 & 2 · External Power Adaptor","warranty":"5-year warranty on electronic mechanism"}'::jsonb,
 false, 5, true),
('RG10','Mechanical Key Safe','Mechanical Lock','49 L',20500,
 'Pure mechanical 3-way locking. No electronics, no batteries, ever.',
 '/images/RG10.jpg', 'Photo similar to RG10 — final swap pending.',
 '{"outer":"330 × 457 × 330 mm (13 × 18 × 13 in)","innerWall":"323 × 450 × 260 mm","weight":"22 kg","volume":"49 L","lock":"3-way mechanical key locking system","accessories":"1 Shelf · Fixing Hardware · 2 Key Hooks · 7 Shooting Bolts · Key Set 1 & 2","warranty":"1-year warranty on mechanical lock"}'::jsonb,
 false, 6, true)
on conflict (code) do nothing;

insert into public.products (code, name, feature, image_url, blurb, wa_text, specs, is_custom, display_order, is_published, price)
values
('Cash-Drop','Cash-Drop Safe','Drawer-loaded cash drop with separate locked vault below.',
 '/images/CUSTOM-CASHDROP.jpg', 'Drawer-loaded cash drop with separate locked vault below.', 'Cash-Drop Safe',
 '{}'::jsonb, true, 7, true, 0),
('Custom-Width','Custom-Width Vault','Low-profile, wide-format. Built around your space.',
 '/images/CUSTOM-WIDE.jpg', 'Low-profile, wide-format. Built around your space.', 'Custom-Width Vault',
 '{}'::jsonb, true, 8, true, 0),
('Double-Cabinet','Double-Cabinet Safe','Two independently-locked vaults in one unit.',
 '/images/CUSTOM-DOUBLE.jpg', 'Two independently-locked vaults in one unit.', 'Double-Cabinet Safe',
 '{}'::jsonb, true, 9, true, 0)
on conflict (code) do nothing;
