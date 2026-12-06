-- SEO for the three live property pages (6 Dec 2026). Run once in Supabase → SQL Editor.
-- Changes only the title, search title and description, description and photo alt text of ASMS-0001,
-- ASMS-CHN-0001 and ASMS-TNJ-0001. Page addresses (slugs) do not change.
-- Every fact here is already in the listing; nothing new is claimed.

-- 1. The optional search title and description columns (the same statements are in schema.sql).
alter table public.properties add column if not exists seo_title text;
alter table public.properties drop constraint if exists properties_seo_title_check;
alter table public.properties add constraint properties_seo_title_check check (seo_title is null or char_length(seo_title) between 10 and 70);
alter table public.properties add column if not exists seo_description text;
alter table public.properties drop constraint if exists properties_seo_description_check;
alter table public.properties add constraint properties_seo_description_check check (seo_description is null or char_length(seo_description) between 50 and 170);

-- 2. ASMS-0001
update public.properties set
  title = $t$6 Adjoining DTCP-Approved Plots for Sale in Aranvoyal, Thiruvallur$t$,
  seo_title = $t$6 DTCP Plots for Sale in Aranvoyal, Thiruvallur | ASMS$t$,
  seo_description = $t$Six adjoining DTCP-approved plots, 15,080 sq ft in all, for sale in Aranvoyal, Thiruvallur, on the Chennai–Thiruvallur Highway. ₹4,000 per sq ft, negotiable.$t$,
  description = $t$Six adjoining DTCP-approved residential plots for sale in Kanakavalli Nagar, Aranvoyal, Thiruvallur: Plot Nos. 39, 40, 41, 95, 96 and 97, offered together with a combined area of 15,080 sq ft. The rate is ₹4,000 per sq ft (₹6.03 crore for all six), negotiable, and the plots are available for immediate sale.

The plots are on the Chennai–Thiruvallur Highway, with a 20-foot service road directly in front. They are next to ECI Good Shepherd Church and opposite DSM Hospitals, with Prathyusha Engineering College nearby, and shops, banks, ATMs, pharmacies and petrol stations in Aranvoyal.

Major employers are close by: United Breweries about 1 km away, Hindustan Coca-Cola Beverages at Nemam about 8.3 km, Caterpillar India about 9 km, Stellantis (Citroën) about 10 km, and Hyundai Motor India at Irungattukottai about 20 km by road. The plots suit residential development or long-term investment.

DTCP approval is as stated by the owner. We recommend an independent legal review of the title and approval documents before you buy. Site visits are by appointment.$t$
where reference = 'ASMS-0001';

-- 3. ASMS-CHN-0001
update public.properties set
  title = $t$Commercial Building for Sale in Mannady, George Town, Chennai$t$,
  seo_title = $t$Commercial Building for Sale in Mannady, Chennai | ASMS$t$,
  seo_description = $t$6,000 sq ft commercial building for sale in Mannady, George Town, Chennai, right behind Mannady Metro. Ready to move; suits a warehouse, trading or offices.$t$,
  description = $t$A commercial building for sale on Muthu Naicken Street, Mannady, George Town, Chennai 600001: 6,000 sq ft built up on 2,200 sq ft of land, ready to move, right behind Mannady Metro Station on the Blue Line, which links directly to the airport.

It sits in the middle of Mannady's wholesale and trading bazaar, close to Chennai Beach railway station and Parry's Corner, with easy access to Broadway, Flower Bazaar and the Chennai Port belt. The street sees heavy footfall and strong rental demand.

Suitable for a warehouse, wholesale trading, a showroom, offices, or as an investment: built-up space here rarely comes up for sale.

Price on request. Title documents, patta and EC are still to be obtained; ask us for their current status. Site visits are by appointment.$t$
where reference = 'ASMS-CHN-0001';

-- 4. ASMS-TNJ-0001
update public.properties set
  title = $t$Engineering College Campus for Sale in Thanjavur, 29.79 Acres$t$,
  seo_title = $t$Engineering College Campus for Sale in Thanjavur | ASMS$t$,
  seo_description = $t$29.79-acre engineering college campus for sale in Thanjavur with about 1,11,158 sq ft of buildings; AICTE approved and Anna University affiliated, per brochure.$t$,
  description = $t$An engineering college campus for sale in Thanjavur: Star Lion College of Engineering and Technology at Manankorai (PIN 614206), on 29 acres 79 cents (29.79 acres) with about 1,11,158 sq ft of buildings. It is a working college, approved by AICTE and affiliated to Anna University, Chennai, according to the college brochure.

Built-up area: ground floor 39,111 sq ft, first floor 36,227 sq ft, second floor 8,520 sq ft, labs 10,744 sq ft, workshop 10,708 sq ft, cafeteria 2,324 sq ft with a 1,097 sq ft open shed, car parking 2,073 sq ft, generator room 274 sq ft and watchman shed 80 sq ft.

Courses currently approved, with yearly intake: B.E. Computer Science and Engineering (60), Mechanical Engineering (60), Civil Engineering (30), Electrical and Electronics Engineering (30), Electronics and Communication Engineering (30), Computer Science and Engineering with AI and Machine Learning (30), and B.Tech. Artificial Intelligence and Data Science (30), a total UG intake of 270; plus M.E. Structural Engineering (18).

Facilities: 22 classrooms, 2 computer labs, a library of 12,672 volumes with 96 national and international journals and DELNET e-journals, a seminar hall, recreation and physical education rooms, separate rest rooms for boys and girls, and 2 buses. Each department has its own laboratories, including a CNC lab, CAD/CAM, thermal, heat transfer, surveying, soil mechanics, hydraulics, materials testing, power systems, power electronics, VLSI, communication systems, AI, machine learning and deep learning labs.

Price, title documents and the terms of transfer are shared on enquiry. Figures are from the college brochure and will be verified before a site visit.$t$
where reference = 'ASMS-TNJ-0001';

-- 5. Alt text for the Thanjavur photos (same photos and order; only the descriptions change).
update public.properties set images = (
  select jsonb_agg(case
      when e->>'path' like '%star-lion-entrance.%' then jsonb_set(e, '{alt}', to_jsonb($t$Main entrance arch of Star Lion College of Engineering and Technology, Thanjavur$t$::text))
      when e->>'path' like '%star-lion-aerial.%' then jsonb_set(e, '{alt}', to_jsonb($t$Aerial view of the engineering college campus in Thanjavur, surrounded by open farmland$t$::text))
      when e->>'path' like '%star-lion-block.%' then jsonb_set(e, '{alt}', to_jsonb($t$Campus block with a glass-fronted round entrance and landscaped drive, Star Lion College, Thanjavur$t$::text))
      when e->>'path' like '%star-lion-library.%' then jsonb_set(e, '{alt}', to_jsonb($t$Library reading hall with tall windows and book stacks at the Thanjavur college campus$t$::text))
      when e->>'path' like '%star-lion-workshop.%' then jsonb_set(e, '{alt}', to_jsonb($t$Mechanical workshop under a steel truss roof at the Thanjavur college campus$t$::text))
      when e->>'path' like '%star-lion-cnc.%' then jsonb_set(e, '{alt}', to_jsonb($t$CNC laboratory machines at the Thanjavur engineering college campus$t$::text))
      else e end order by n)
  from jsonb_array_elements(images) with ordinality as x(e, n))
where reference = 'ASMS-TNJ-0001';

-- 6. Check: three rows, each with its search title, and six photos with the new alt text.
select reference, title, seo_title, char_length(seo_title) as seo_title_chars, char_length(seo_description) as seo_description_chars,
       jsonb_array_length(images) as photos, (select string_agg(e->>'alt', ' / ') from jsonb_array_elements(images) e) as alt_text
from public.properties where reference in ('ASMS-0001', 'ASMS-CHN-0001', 'ASMS-TNJ-0001') order by reference;
