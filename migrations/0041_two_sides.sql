update site_content set value = 'Boring PE is a private enterprise with two sides: Boring Marrow, the business, and Impact Marrow, the social side. Build, Co-Build, Own and Enable are parts of Boring Marrow.', updated_at = now()
 where site = 'boringpe' and key = 'frameworkIntro';

update site_content set value = 'Build is part of Boring Marrow. Boring PE starts businesses of its own. Build is separate from Co-Build, Own and Enable.', updated_at = now()
 where site = 'boringpe' and key = 'buildBody';

update site_content set value = 'Co-Build is part of Boring Marrow. Boring PE builds with partners. It is separate from Build, Own and Enable.', updated_at = now()
 where site = 'boringpe' and key = 'coBuildBody';

update site_content set value = 'Own is part of Boring Marrow. Boring PE holds ownership interests. It is separate from Build, Co-Build and Enable.', updated_at = now()
 where site = 'boringpe' and key = 'ownBody';

update site_content set value = 'Enable is part of Boring Marrow. It helps for-profit businesses and non-profits. It does not replace Build, Co-Build or Own.', updated_at = now()
 where site = 'boringpe' and key = 'enableBody';

update site_content set value = 'Boring Marrow is the business of Boring PE. Build, Co-Build, Own and Enable are its four parts, kept separate from each other.', updated_at = now()
 where site = 'boringpe' and key = 'stackBody';

update site_content set value = 'The social side of Boring PE. It is funded through its own fund. It is not part of Boring Marrow.', updated_at = now()
 where site = 'boringpe' and key = 'impactBody';

update site_content set value = 'Boring PE is a private enterprise. It has two sides. Boring Marrow is the business, made of Build, Co-Build, Own and Enable. Impact Marrow is the social side.', updated_at = now()
 where site = 'boringpe' and key = 'aboutBody';
