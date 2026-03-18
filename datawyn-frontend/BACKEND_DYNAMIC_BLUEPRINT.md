# Dynamic Website Backend Blueprint (Spring Boot, Admin-Only CMS)

## 1) Objective

Current frontend is static. Goal is to make all manageable sections dynamic using a Java Spring Boot backend with:

- Public read APIs for website content
- Admin-only dashboard APIs for create/update/delete
- Media upload support (images/files)
- Dynamic contact form submissions
- Dynamic career page + job applications

No public user accounts are needed. Only admin login is required.

---

## 2) Recommended Architecture

- Backend: Spring Boot 3.x, Java 17+
- Database: PostgreSQL (recommended)
- ORM: Spring Data JPA + Hibernate
- Security: Spring Security + JWT (ADMIN role only)
- Validation: Jakarta Validation
- API docs: springdoc-openapi (Swagger)
- File storage:
  - Phase 1: Local storage (for fast dev)
  - Phase 2: S3/Cloud storage (production)
- Migrations: Flyway or Liquibase

Suggested package structure:

- config
- security
- controller
  - publicapi
  - admin
- service
- repository
- entity
- dto
  - request
  - response
- mapper
- exception

---

## 3) Dynamic Scope (What becomes DB-driven)

1. Hero section
2. About section
3. Services
4. Portfolio projects
5. Why Us section
6. Testimonials
7. Team section
8. Contact section info (email/phone/address/social)
9. Footer links/content
10. Global site settings (brand name, logo, SEO defaults)
11. Contact form submissions
12. Career page content
13. Job postings
14. Job applications
15. Uploaded media assets

---

## 4) Entity Plan (16 Entities)

## 4.1 Authentication / Admin

### Entity: AdminUser
Fields:
- id (Long, PK)
- username (String, unique)
- email (String, unique)
- passwordHash (String)
- role (Enum: ADMIN)
- isActive (Boolean)
- lastLoginAt (LocalDateTime)
- createdAt, updatedAt

DTOs:
- AdminLoginRequestDTO: usernameOrEmail, password
- AdminLoginResponseDTO: accessToken, refreshToken, expiresIn, adminProfile
- AdminProfileDTO: id, username, email, role, isActive

---

## 4.2 Shared Media

### Entity: MediaAsset
Fields:
- id (Long, PK)
- fileName (String)
- originalName (String)
- fileType (String)
- mimeType (String)
- fileSize (Long)
- storagePath (String)
- publicUrl (String)
- altText (String)
- uploadedByAdminId (Long)
- createdAt, updatedAt

DTOs:
- MediaUploadResponseDTO: id, publicUrl, fileName, fileType, fileSize
- MediaAssetDTO: id, publicUrl, altText, mimeType, createdAt

---

## 4.3 Website Content Entities

### Entity: HeroContent (single row)
Fields:
- id
- heading
- subheading
- primaryButtonText
- primaryButtonLink
- secondaryButtonText
- secondaryButtonLink
- heroImageMediaId (FK MediaAsset)
- isActive
- sortOrder
- createdAt, updatedAt

DTOs:
- HeroContentRequestDTO
- HeroContentResponseDTO

### Entity: AboutContent (single row)
Fields:
- id
- subtitle
- title
- description
- bullet1, bullet2, bullet3
- primaryButtonText
- primaryButtonLink
- mainImageMediaId
- secondaryImageMediaId
- statYearsLabel, statYearsValue
- statClientsLabel, statClientsValue
- isActive
- createdAt, updatedAt

DTOs:
- AboutContentRequestDTO
- AboutContentResponseDTO

### Entity: ServiceItem
Fields:
- id
- title
- description
- iconClass (example: bi bi-code-slash)
- badgeText (nullable)
- linkUrl
- linkText
- aosDelay (Integer)
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- ServiceItemRequestDTO
- ServiceItemResponseDTO

### Entity: PortfolioProject
Fields:
- id
- title
- description
- category (Enum: WEB, MOBILE, BRANDING, UI)
- categoryClass (derived: filter-web/filter-mobile/filter-branding/filter-ui)
- typeLabel (example: Web Design)
- rating (BigDecimal(2,1))
- imageMediaId
- previewImageMediaId (optional)
- detailsUrl (nullable)
- techStackJson (JSON array of strings)
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- PortfolioProjectRequestDTO
- PortfolioProjectResponseDTO

### Entity: WhyUsContent (single row)
Fields:
- id
- sectionTitle
- sectionSubtitle
- introTitle
- introDescription
- primaryButtonText
- primaryButtonLink
- secondaryButtonText
- secondaryButtonLink
- showcaseImageMediaId
- isActive
- createdAt, updatedAt

DTOs:
- WhyUsContentRequestDTO
- WhyUsContentResponseDTO

### Entity: WhyUsFeature
Fields:
- id
- title
- description
- iconClass
- statLabel
- statValue
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- WhyUsFeatureRequestDTO
- WhyUsFeatureResponseDTO

### Entity: WhyUsChecklistItem
Fields:
- id
- title
- description
- iconClass
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- WhyUsChecklistItemRequestDTO
- WhyUsChecklistItemResponseDTO

### Entity: Testimonial
Fields:
- id
- name
- role
- company
- message
- rating (Integer 1-5)
- avatarMediaId
- isVerified
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- TestimonialRequestDTO
- TestimonialResponseDTO

### Entity: TeamMember
Fields:
- id
- name
- designation
- bio
- memberType (Enum: CORE, LEADERSHIP)
- profileImageMediaId
- socialLinkedin
- socialTwitter
- socialGithub
- socialInstagram
- socialDribbble
- socialBehance
- email
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- TeamMemberRequestDTO
- TeamMemberResponseDTO

### Entity: ContactContent (single row)
Fields:
- id
- sectionTitle
- sectionSubtitle
- formTitle
- formDescription
- infoTitle
- infoDescription
- email
- phone
- addressLine1
- addressLine2
- responseTimeText
- officeHoursText
- socialLinkedin
- socialTwitter
- socialGithub
- socialDiscord
- statResponseTime
- statSatisfaction
- statProjects
- isActive
- createdAt, updatedAt

DTOs:
- ContactContentRequestDTO
- ContactContentResponseDTO

### Entity: FooterContent (single row)
Fields:
- id
- brandName
- addressLine1
- addressLine2
- phone
- email
- copyrightText
- creditsText
- socialFacebook
- socialInstagram
- socialLinkedin
- socialTwitter
- isActive
- createdAt, updatedAt

DTOs:
- FooterContentRequestDTO
- FooterContentResponseDTO

### Entity: FooterLinkGroup
Fields:
- id
- title
- isActive
- displayOrder
- createdAt, updatedAt

### Entity: FooterLink
Fields:
- id
- groupId (FK)
- label
- url
- isExternal
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- FooterLinkGroupRequestDTO / ResponseDTO (include links array)
- FooterLinkRequestDTO / ResponseDTO

### Entity: SiteSetting
Fields:
- id
- settingKey (unique)
- settingValue
- valueType (STRING, NUMBER, BOOLEAN, JSON)
- description
- updatedAt

Use for:
- siteName
- logoMediaId
- defaultSEO title/description
- defaultOG image

---

## 4.4 Form / Lead Entities

### Entity: ContactSubmission
Fields:
- id
- name
- email
- subject
- message
- status (NEW, IN_REVIEW, RESOLVED, SPAM)
- ipAddress
- userAgent
- createdAt, updatedAt

DTOs:
- ContactSubmissionRequestDTO (public)
- ContactSubmissionResponseDTO (admin)
- ContactSubmissionStatusUpdateDTO

### Entity: CareerPageContent (single row)
Fields:
- id
- heading
- subtitle
- introText
- ctaText
- ctaLink
- isActive
- updatedAt

DTOs:
- CareerPageContentRequestDTO
- CareerPageContentResponseDTO

### Entity: JobPosting
Fields:
- id
- title
- department
- location
- employmentType (FULL_TIME, PART_TIME, CONTRACT, INTERN)
- experienceLevel
- salaryMin
- salaryMax
- currency
- description
- responsibilitiesJson
- requirementsJson
- skillsJson
- status (DRAFT, PUBLISHED, CLOSED)
- applicationDeadline
- isFeatured
- isActive
- displayOrder
- createdAt, updatedAt

DTOs:
- JobPostingRequestDTO
- JobPostingResponseDTO

### Entity: JobApplication
Fields:
- id
- jobPostingId
- fullName
- email
- phone
- linkedinUrl
- portfolioUrl
- coverLetter
- resumeMediaId
- status (NEW, SHORTLISTED, REJECTED, HIRED)
- notes
- createdAt, updatedAt

DTOs:
- JobApplicationRequestDTO (public)
- JobApplicationResponseDTO (admin)
- JobApplicationStatusUpdateDTO

---

## 5) API Design

## 5.1 Auth APIs

### Public/Admin Auth
- POST /api/v1/auth/admin/login
- POST /api/v1/auth/admin/refresh
- POST /api/v1/auth/admin/logout
- GET /api/v1/auth/admin/me

---

## 5.2 Public Content APIs (read-only)

- GET /api/v1/public/home
  - returns combined payload for hero/about/services/portfolio/why-us/testimonials/team/contact/footer/settings

Or separate endpoints:
- GET /api/v1/public/hero
- GET /api/v1/public/about
- GET /api/v1/public/services
- GET /api/v1/public/portfolio?category=web|mobile|branding|ui
- GET /api/v1/public/why-us
- GET /api/v1/public/testimonials
- GET /api/v1/public/team
- GET /api/v1/public/contact
- GET /api/v1/public/footer
- GET /api/v1/public/settings
- GET /api/v1/public/careers
- GET /api/v1/public/jobs
- GET /api/v1/public/jobs/{id}

### Public form submit APIs
- POST /api/v1/public/contact-submissions
- POST /api/v1/public/job-applications

---

## 5.3 Admin CMS APIs (JWT ADMIN required)

### Media
- POST /api/v1/admin/media/upload
- GET /api/v1/admin/media
- DELETE /api/v1/admin/media/{id}

### Section Content CRUD
- GET/PUT /api/v1/admin/hero
- GET/PUT /api/v1/admin/about
- GET/PUT /api/v1/admin/why-us/content
- GET/PUT /api/v1/admin/contact/content
- GET/PUT /api/v1/admin/footer/content
- GET/PUT /api/v1/admin/careers/content
- GET/PUT /api/v1/admin/settings

### Collection CRUD
- GET/POST /api/v1/admin/services
- PUT/DELETE /api/v1/admin/services/{id}
- PATCH /api/v1/admin/services/reorder

- GET/POST /api/v1/admin/portfolio
- PUT/DELETE /api/v1/admin/portfolio/{id}
- PATCH /api/v1/admin/portfolio/reorder

- GET/POST /api/v1/admin/why-us/features
- PUT/DELETE /api/v1/admin/why-us/features/{id}

- GET/POST /api/v1/admin/why-us/checklist
- PUT/DELETE /api/v1/admin/why-us/checklist/{id}

- GET/POST /api/v1/admin/testimonials
- PUT/DELETE /api/v1/admin/testimonials/{id}

- GET/POST /api/v1/admin/team
- PUT/DELETE /api/v1/admin/team/{id}

- GET/POST /api/v1/admin/footer/link-groups
- PUT/DELETE /api/v1/admin/footer/link-groups/{id}
- GET/POST /api/v1/admin/footer/links
- PUT/DELETE /api/v1/admin/footer/links/{id}

### Contact submissions admin
- GET /api/v1/admin/contact-submissions
- GET /api/v1/admin/contact-submissions/{id}
- PATCH /api/v1/admin/contact-submissions/{id}/status
- DELETE /api/v1/admin/contact-submissions/{id}

### Career admin
- GET/POST /api/v1/admin/jobs
- PUT/DELETE /api/v1/admin/jobs/{id}
- PATCH /api/v1/admin/jobs/{id}/status
- GET /api/v1/admin/job-applications
- GET /api/v1/admin/job-applications/{id}
- PATCH /api/v1/admin/job-applications/{id}/status
- DELETE /api/v1/admin/job-applications/{id}

---

## 6) Validation Rules (important)

Examples:
- title: required, max 150
- description/message: max 2000
- email: valid format
- rating: 1 to 5
- category: strict enum
- URLs: valid URL or nullable
- file upload: MIME whitelist + max size

Contact form anti-spam:
- rate limit by IP
- optional captcha
- basic keyword filter

---

## 7) Security Plan (Admin-only)

- Single role system: ADMIN
- JWT access token short expiry (15m)
- refresh token in secure httpOnly cookie or DB-backed token table
- Password hash: BCrypt
- CORS allow only frontend admin domain(s)
- Public APIs are read-only + submission endpoints
- Admin APIs fully protected with role checks
- Audit columns for create/update actions

---

## 8) Frontend Integration Contract

Frontend React should:

- Replace hardcoded arrays with API fetch from `/api/v1/public/...`
- On app load, request combined `/public/home` payload (recommended)
- Keep existing CSS classes and structure unchanged
- For admin dashboard:
  - Login -> store token
  - CRUD screens for each section
  - Media upload + picker (select existing media)

---

## 9) Suggested DB Tables Summary

1. admin_user
2. media_asset
3. hero_content
4. about_content
5. service_item
6. portfolio_project
7. whyus_content
8. whyus_feature
9. whyus_checklist_item
10. testimonial
11. team_member
12. contact_content
13. footer_content
14. footer_link_group
15. footer_link
16. site_setting
17. contact_submission
18. career_page_content
19. job_posting
20. job_application

(If needed, this can be reduced by merging section tables into a generic `cms_block` JSON model.)

---

## 10) Implementation Order (for fast delivery)

Phase 1 (Core CMS)
1. Auth + AdminUser + JWT
2. Media upload
3. Hero/About/Services/Portfolio APIs
4. Public home endpoint

Phase 2 (Remaining sections)
5. WhyUs + Testimonials + Team
6. Contact content + Footer content + Settings

Phase 3 (Forms + Careers)
7. Contact submissions
8. Career page + Job posting + Job application

Phase 4 (Production hardening)
9. Audit logs, rate limits, caching, monitoring, S3 storage

---

## 11) Ready Prompt for Any AI Agent

Use this prompt to generate backend quickly:

"Create a Spring Boot 3 (Java 17) admin-only CMS backend for a portfolio website.
Requirements:
- JWT auth for ADMIN only
- PostgreSQL + JPA + Flyway
- Entities and fields exactly as specified in BACKEND_DYNAMIC_BLUEPRINT.md
- Public read APIs under /api/v1/public
- Admin CRUD APIs under /api/v1/admin
- Media upload API and media references in content entities
- Contact submission + Career jobs + Job applications
- DTO/request/response separation
- Validation, global exception handling, swagger docs
- Include controller, service, repository, mapper, security config, and migration scripts
- Return sample OpenAPI and Postman collection"

---

## 12) Notes for Your Current Frontend

Your current React structure already matches dynamic CMS pattern well:

- Services section -> should consume `service_item`
- Portfolio section -> should consume `portfolio_project`
- Testimonials section -> should consume `testimonial`
- Team section -> should consume `team_member`
- Contact + Footer -> should consume their respective single-row content entities

This means backend-first conversion is straightforward with minimal UI refactor.

---

## 13) SQL Schema Draft (PostgreSQL)

Use this as Flyway `V1__init_schema.sql` base. Adjust names as needed.

```sql
-- enums
CREATE TYPE admin_role AS ENUM ('ADMIN');
CREATE TYPE value_type AS ENUM ('STRING', 'NUMBER', 'BOOLEAN', 'JSON');
CREATE TYPE portfolio_category AS ENUM ('WEB', 'MOBILE', 'BRANDING', 'UI');
CREATE TYPE member_type AS ENUM ('CORE', 'LEADERSHIP');
CREATE TYPE submission_status AS ENUM ('NEW', 'IN_REVIEW', 'RESOLVED', 'SPAM');
CREATE TYPE job_posting_status AS ENUM ('DRAFT', 'PUBLISHED', 'CLOSED');
CREATE TYPE application_status AS ENUM ('NEW', 'SHORTLISTED', 'REJECTED', 'HIRED');
CREATE TYPE employment_type AS ENUM ('FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN');

-- admin
CREATE TABLE admin_user (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(80) UNIQUE NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role admin_role NOT NULL DEFAULT 'ADMIN',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- media
CREATE TABLE media_asset (
  id BIGSERIAL PRIMARY KEY,
  file_name VARCHAR(255) NOT NULL,
  original_name VARCHAR(255),
  file_type VARCHAR(50),
  mime_type VARCHAR(120),
  file_size BIGINT,
  storage_path VARCHAR(500),
  public_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255),
  uploaded_by_admin_id BIGINT REFERENCES admin_user(id),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- single content blocks
CREATE TABLE hero_content (
  id BIGSERIAL PRIMARY KEY,
  heading VARCHAR(250) NOT NULL,
  subheading TEXT,
  primary_button_text VARCHAR(80),
  primary_button_link VARCHAR(255),
  secondary_button_text VARCHAR(80),
  secondary_button_link VARCHAR(255),
  hero_image_media_id BIGINT REFERENCES media_asset(id),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE about_content (
  id BIGSERIAL PRIMARY KEY,
  subtitle VARCHAR(180),
  title VARCHAR(250) NOT NULL,
  description TEXT,
  bullet1 VARCHAR(300),
  bullet2 VARCHAR(300),
  bullet3 VARCHAR(300),
  primary_button_text VARCHAR(80),
  primary_button_link VARCHAR(255),
  main_image_media_id BIGINT REFERENCES media_asset(id),
  secondary_image_media_id BIGINT REFERENCES media_asset(id),
  stat_years_label VARCHAR(120),
  stat_years_value VARCHAR(50),
  stat_clients_label VARCHAR(120),
  stat_clients_value VARCHAR(50),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE whyus_content (
  id BIGSERIAL PRIMARY KEY,
  section_title VARCHAR(120),
  section_subtitle VARCHAR(255),
  intro_title VARCHAR(200),
  intro_description TEXT,
  primary_button_text VARCHAR(80),
  primary_button_link VARCHAR(255),
  secondary_button_text VARCHAR(80),
  secondary_button_link VARCHAR(255),
  showcase_image_media_id BIGINT REFERENCES media_asset(id),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE contact_content (
  id BIGSERIAL PRIMARY KEY,
  section_title VARCHAR(120),
  section_subtitle VARCHAR(255),
  form_title VARCHAR(200),
  form_description TEXT,
  info_title VARCHAR(200),
  info_description TEXT,
  email VARCHAR(180),
  phone VARCHAR(60),
  address_line1 VARCHAR(255),
  address_line2 VARCHAR(255),
  response_time_text VARCHAR(120),
  office_hours_text VARCHAR(120),
  social_linkedin VARCHAR(255),
  social_twitter VARCHAR(255),
  social_github VARCHAR(255),
  social_discord VARCHAR(255),
  stat_response_time VARCHAR(60),
  stat_satisfaction VARCHAR(60),
  stat_projects VARCHAR(60),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE footer_content (
  id BIGSERIAL PRIMARY KEY,
  brand_name VARCHAR(120),
  address_line1 VARCHAR(255),
  address_line2 VARCHAR(255),
  phone VARCHAR(60),
  email VARCHAR(180),
  copyright_text VARCHAR(255),
  credits_text VARCHAR(255),
  social_facebook VARCHAR(255),
  social_instagram VARCHAR(255),
  social_linkedin VARCHAR(255),
  social_twitter VARCHAR(255),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE career_page_content (
  id BIGSERIAL PRIMARY KEY,
  heading VARCHAR(250),
  subtitle VARCHAR(255),
  intro_text TEXT,
  cta_text VARCHAR(120),
  cta_link VARCHAR(255),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- list content
CREATE TABLE service_item (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  description TEXT,
  icon_class VARCHAR(80),
  badge_text VARCHAR(80),
  link_url VARCHAR(255),
  link_text VARCHAR(60),
  aos_delay INT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE portfolio_project (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  description TEXT,
  category portfolio_category NOT NULL,
  type_label VARCHAR(100),
  rating NUMERIC(2,1),
  image_media_id BIGINT REFERENCES media_asset(id),
  preview_image_media_id BIGINT REFERENCES media_asset(id),
  details_url VARCHAR(255),
  tech_stack_json JSONB,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE whyus_feature (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(180),
  description TEXT,
  icon_class VARCHAR(80),
  stat_label VARCHAR(120),
  stat_value VARCHAR(60),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE whyus_checklist_item (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(180),
  description TEXT,
  icon_class VARCHAR(80),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE testimonial (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  role VARCHAR(180),
  company VARCHAR(120),
  message TEXT,
  rating INT CHECK (rating BETWEEN 1 AND 5),
  avatar_media_id BIGINT REFERENCES media_asset(id),
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE team_member (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  designation VARCHAR(180),
  bio TEXT,
  member_type member_type NOT NULL,
  profile_image_media_id BIGINT REFERENCES media_asset(id),
  social_linkedin VARCHAR(255),
  social_twitter VARCHAR(255),
  social_github VARCHAR(255),
  social_instagram VARCHAR(255),
  social_dribbble VARCHAR(255),
  social_behance VARCHAR(255),
  email VARCHAR(180),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE footer_link_group (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(120),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE footer_link (
  id BIGSERIAL PRIMARY KEY,
  group_id BIGINT NOT NULL REFERENCES footer_link_group(id) ON DELETE CASCADE,
  label VARCHAR(120),
  url VARCHAR(255),
  is_external BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE site_setting (
  id BIGSERIAL PRIMARY KEY,
  setting_key VARCHAR(120) UNIQUE NOT NULL,
  setting_value TEXT,
  value_type value_type NOT NULL,
  description VARCHAR(255),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- forms
CREATE TABLE contact_submission (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  subject VARCHAR(180),
  message TEXT NOT NULL,
  status submission_status NOT NULL DEFAULT 'NEW',
  ip_address VARCHAR(60),
  user_agent TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE job_posting (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  department VARCHAR(120),
  location VARCHAR(120),
  employment_type employment_type,
  experience_level VARCHAR(80),
  salary_min NUMERIC(12,2),
  salary_max NUMERIC(12,2),
  currency VARCHAR(12),
  description TEXT,
  responsibilities_json JSONB,
  requirements_json JSONB,
  skills_json JSONB,
  status job_posting_status NOT NULL DEFAULT 'DRAFT',
  application_deadline DATE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE job_application (
  id BIGSERIAL PRIMARY KEY,
  job_posting_id BIGINT NOT NULL REFERENCES job_posting(id) ON DELETE CASCADE,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(60),
  linkedin_url VARCHAR(255),
  portfolio_url VARCHAR(255),
  cover_letter TEXT,
  resume_media_id BIGINT REFERENCES media_asset(id),
  status application_status NOT NULL DEFAULT 'NEW',
  notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

## 14) Java Entity Skeleton Templates

Use a shared base:

```java
@MappedSuperclass
@Getter @Setter
public abstract class BaseAuditEntity {
  @CreationTimestamp
  @Column(name = "created_at", nullable = false, updatable = false)
  private LocalDateTime createdAt;

  @UpdateTimestamp
  @Column(name = "updated_at", nullable = false)
  private LocalDateTime updatedAt;
}
```

Example `PortfolioProject`:

```java
@Entity
@Table(name = "portfolio_project")
@Getter @Setter
public class PortfolioProject extends BaseAuditEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, length = 220)
  private String title;

  @Column(columnDefinition = "TEXT")
  private String description;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private PortfolioCategory category;

  @Column(name = "type_label", length = 100)
  private String typeLabel;

  @Column(precision = 2, scale = 1)
  private BigDecimal rating;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "image_media_id")
  private MediaAsset imageMedia;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "preview_image_media_id")
  private MediaAsset previewImageMedia;

  @Column(name = "details_url", length = 255)
  private String detailsUrl;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(name = "tech_stack_json")
  private List<String> techStack;

  @Column(name = "is_active", nullable = false)
  private boolean active = true;

  @Column(name = "display_order", nullable = false)
  private Integer displayOrder = 1;
}
```

Example `ContactSubmission`:

```java
@Entity
@Table(name = "contact_submission")
@Getter @Setter
public class ContactSubmission extends BaseAuditEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, length = 120)
  private String name;

  @Column(nullable = false, length = 180)
  private String email;

  @Column(length = 180)
  private String subject;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String message;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private SubmissionStatus status = SubmissionStatus.NEW;

  @Column(name = "ip_address", length = 60)
  private String ipAddress;

  @Column(name = "user_agent", columnDefinition = "TEXT")
  private String userAgent;
}
```

Repository skeleton:

```java
public interface PortfolioProjectRepository extends JpaRepository<PortfolioProject, Long> {
  List<PortfolioProject> findByActiveTrueOrderByDisplayOrderAsc();
  List<PortfolioProject> findByActiveTrueAndCategoryOrderByDisplayOrderAsc(PortfolioCategory category);
}
```

Service skeleton:

```java
public interface PortfolioProjectService {
  List<PortfolioProjectResponseDTO> getPublicProjects(String category);
  PortfolioProjectResponseDTO create(PortfolioProjectRequestDTO dto);
  PortfolioProjectResponseDTO update(Long id, PortfolioProjectRequestDTO dto);
  void delete(Long id);
  void reorder(List<Long> orderedIds);
}
```

---

## 15) DTO Package-Wise File Matrix

Suggested files under `dto/request` and `dto/response`:

### Auth
- request/AdminLoginRequestDTO.java
- response/AdminLoginResponseDTO.java
- response/AdminProfileDTO.java

### Media
- request/MediaUploadRequestDTO.java (optional metadata wrapper)
- response/MediaUploadResponseDTO.java
- response/MediaAssetDTO.java

### Home Content
- request/HeroContentRequestDTO.java
- response/HeroContentResponseDTO.java
- request/AboutContentRequestDTO.java
- response/AboutContentResponseDTO.java
- request/ServiceItemRequestDTO.java
- response/ServiceItemResponseDTO.java
- request/PortfolioProjectRequestDTO.java
- response/PortfolioProjectResponseDTO.java
- request/WhyUsContentRequestDTO.java
- response/WhyUsContentResponseDTO.java
- request/WhyUsFeatureRequestDTO.java
- response/WhyUsFeatureResponseDTO.java
- request/WhyUsChecklistItemRequestDTO.java
- response/WhyUsChecklistItemResponseDTO.java
- request/TestimonialRequestDTO.java
- response/TestimonialResponseDTO.java
- request/TeamMemberRequestDTO.java
- response/TeamMemberResponseDTO.java
- request/ContactContentRequestDTO.java
- response/ContactContentResponseDTO.java
- request/FooterContentRequestDTO.java
- response/FooterContentResponseDTO.java
- request/FooterLinkGroupRequestDTO.java
- response/FooterLinkGroupResponseDTO.java
- request/FooterLinkRequestDTO.java
- response/FooterLinkResponseDTO.java
- request/SiteSettingUpdateDTO.java
- response/SiteSettingDTO.java

### Public Aggregated Response
- response/HomePageResponseDTO.java
  - hero
  - about
  - services[]
  - portfolio[]
  - whyUs
  - testimonials[]
  - team[]
  - contact
  - footer
  - settings map

### Forms/Careers
- request/ContactSubmissionRequestDTO.java
- response/ContactSubmissionResponseDTO.java
- request/ContactSubmissionStatusUpdateDTO.java
- request/CareerPageContentRequestDTO.java
- response/CareerPageContentResponseDTO.java
- request/JobPostingRequestDTO.java
- response/JobPostingResponseDTO.java
- request/JobApplicationRequestDTO.java
- response/JobApplicationResponseDTO.java
- request/JobApplicationStatusUpdateDTO.java

---

## 16) Postman Collection Structure

Collection name: `DataWyn Dynamic CMS API`

Variables:
- `baseUrl` = `http://localhost:8080/api/v1`
- `adminToken`

Folders:

1. **Auth**
   - Admin Login
   - Refresh Token
   - Me

2. **Public - Content**
   - Get Home
   - Get Hero
   - Get About
   - Get Services
   - Get Portfolio (optional category param)
   - Get Why Us
   - Get Testimonials
   - Get Team
   - Get Contact
   - Get Footer
   - Get Careers
   - Get Jobs
   - Get Job Detail

3. **Public - Forms**
   - Submit Contact Form
   - Submit Job Application (multipart if resume upload)

4. **Admin - Media**
   - Upload Media (multipart)
   - List Media
   - Delete Media

5. **Admin - Home Sections**
   - Update Hero
   - Update About
   - CRUD Services
   - CRUD Portfolio
   - Update WhyUs Content
   - CRUD WhyUs Features
   - CRUD WhyUs Checklist
   - CRUD Testimonials
   - CRUD Team Members
   - Update Contact Content
   - Update Footer Content
   - CRUD Footer Link Groups/Links
   - Update Site Settings

6. **Admin - Submissions**
   - List Contact Submissions
   - Update Contact Submission Status
   - List Job Applications
   - Update Job Application Status

7. **Admin - Careers**
   - Update Career Page Content
   - CRUD Jobs
   - Publish/Close Job

Pre-request script:
- Attach `Authorization: Bearer {{adminToken}}` for admin folder requests.

---

## 17) AI-Agent + Copilot Integration Checklist

Use this step-by-step workflow to get working backend quickly:

1. Create Spring Boot project with dependencies:
   - Web, Security, Validation, JPA, PostgreSQL, Lombok, Flyway, OAuth2 Resource Server (optional), OpenAPI.
2. Add DB + JWT config (`application.yml`).
3. Apply migration scripts (`V1__init_schema.sql`, `V2__seed_admin.sql`).
4. Generate entities + enums exactly from Section 13.
5. Create DTOs from Section 15.
6. Implement mappers (MapStruct or manual).
7. Implement repositories, services, controllers.
8. Implement JWT auth flow and security filters.
9. Implement media storage service + upload endpoint.
10. Implement public aggregate endpoint `/public/home`.
11. Import Postman collection and validate each endpoint.
12. Connect frontend React:
    - Replace hardcoded content with fetched API data.
    - Keep CSS/HTML classes unchanged.

Definition of done:
- Admin can login
- Admin can upload media
- Admin can CRUD all sections
- Public website renders via API
- Contact form and careers flow store DB records
- Swagger + Postman both working

