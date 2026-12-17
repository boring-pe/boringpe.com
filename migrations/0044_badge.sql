update site_content
set value = 'Boring Private Enterprise', updated_at = now()
where site = 'boringpe' and key = 'badge';
