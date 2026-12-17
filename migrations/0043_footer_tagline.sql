update site_content
set value = 'A private enterprise that builds, co-builds, enables, grows, invests in and acquires profitable, scalable and sustainable businesses, investable and commercial projects through Boring Marrow and non-profit activities through Impact Marrow.',
    updated_at = now()
where site = 'boringpe' and key = 'footerTagline';
