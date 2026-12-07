-- Boring Marrow is the Enable firm: for-profit and non-profit help, and the internal operation of Build, Co-Build and Own.
update site_content set value = 'Three separate activities of Boring PE: Build, Co-Build and Own. Boring Marrow manages and operates them inside the firm. They are not mixed with each other.', updated_at = now()
 where site = 'boringpe' and key = 'frameworkIntro';

update site_content set value = 'Enable is Boring Marrow. It helps for-profit businesses and non-profits, and it manages and operates Build, Co-Build and Own inside Boring PE.', updated_at = now()
 where site = 'boringpe' and key = 'enableBody';

update site_content set value = 'Boring Marrow is Boring PE''s Enable firm. It helps for-profit businesses and non-profits. Inside the firm, it manages and operates Build, Co-Build and Own.', updated_at = now()
 where site = 'boringpe' and key = 'stackBody';

update site_content set value = 'Boring PE is a private enterprise. Build, Co-Build and Own are its three activities. Boring Marrow is the Enable firm: it helps for-profit businesses and non-profits, and it manages and operates those three activities inside Boring PE. Impact Marrow sits beside the firm.', updated_at = now()
 where site = 'boringpe' and key = 'aboutBody';
