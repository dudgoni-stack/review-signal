create table public.review_requests (
  id uuid primary key default gen_random_uuid(),
  product text not null check (product = btrim(product) and char_length(product) between 2 and 300),
  category text not null check (category in ('건강기능식품', '이너뷰티', '화장품·기타')),
  image_path text unique check (
    image_path is null or image_path ~ ('^' || id::text || '/[a-f0-9-]{36}\.webp$')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index review_requests_created on public.review_requests (created_at desc, id desc);
create index review_requests_category_created on public.review_requests (category, created_at desc, id desc);

-- 서버에서만 접근한다. 로그인이나 사용자별 정책은 이 단계에서 도입하지 않는다.
revoke all on public.review_requests from public, anon, authenticated;
grant select, insert, update, delete on public.review_requests to service_role;
alter table public.review_requests enable row level security;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('review-evidence', 'review-evidence', false, 2097152, array['image/webp']);
