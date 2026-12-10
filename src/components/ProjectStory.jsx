import ProjectGallery from "@/components/ProjectGallery";
import { ArrowIcon } from "@/components/CtaBanner";

// Long-form project pages (such as Atlas de l'Afrique): each block of the
// project's `story` list in src/data/projects.js becomes one section.

const ICONS = {
  devices: "M3 5h13v10H3zM7 19h5M18 9h3v11h-3z",
  signal: "M4 20v-3M9 20v-7M14 20v-11M19 20V4",
  data: "M12 3v12M7 10l5 5 5-5M5 21h14",
  interface: "M4 4h16v16H4zM4 9h16M9 9v11",
  content: "M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zM20 5h-4a3 3 0 0 0-3 3",
  school: "M3 10l9-6 9 6M5 10v9h14v-9M10 19v-5h4v5",
  teacher: "M3 4h18v11H3zM8 21l4-6 4 6M7 9h6",
  pupil: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21a7 7 0 0 1 14 0",
  minimal: "M4 7h16M7 12h10M10 17h4",
  mask: "M3 9c3-3 15-3 18 0-1 6-4 9-9 9s-8-3-9-9zM8 11h2M14 11h2",
  lock: "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",
  survey: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15 15l6 6M7 10h6M10 7v6",
  sample: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7 15h10",
  truck: "M2 6h12v10H2zM14 10h4l3 3v3h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  plan: "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4M8 14h3M8 17h6",
  finance: "M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18",
  trade: "M4 8h13l-3-3M20 16H7l3 3",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
};

function Icon({ name }) {
  return (
    <span className="story-icon" aria-hidden="true">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <path d={ICONS[name] || ICONS.content} />
      </svg>
    </span>
  );
}

const Paragraphs = ({ items, className = "story-text" }) =>
  items.map((text) => (
    <p className={className} key={text}>
      {text}
    </p>
  ));

function Heading({ block, id, light }) {
  return (
    <>
      {block.eyebrow ? (
        <p className={`eyebrow${light ? " eyebrow-light" : ""}`}>{block.eyebrow}</p>
      ) : null}
      <h2 className="section-title story-title" id={id}>
        {block.title}
      </h2>
    </>
  );
}

function Conviction({ block, id }) {
  return (
    <section className="section story-conviction" aria-labelledby={id}>
      <div className="container story-two-col">
        <div>
          <Heading block={block} id={id} />
        </div>
        <div>
          <Paragraphs items={block.paragraphs} />
          {block.quote ? (
            <blockquote className="story-quote">
              <p>{block.quote}</p>
            </blockquote>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Scope({ block, id }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container">
        <div className="story-scope-head">
          <Heading block={block} id={id} />
          <p className="story-lead">{block.lead}</p>
        </div>
        <ol
          className={`story-scope${
            (block.items.length + (block.summary ? 1 : 0)) % 4 !== 0 &&
            (block.items.length + (block.summary ? 1 : 0)) % 3 === 0
              ? " story-scope-3"
              : ""
          }`}
        >
          {block.items.map((item, i) => (
            <li key={item.text}>
              <div className="story-role-head">
                <Icon name={item.icon} />
                <span className="story-role-index">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p>{item.text}</p>
            </li>
          ))}
          {block.summary ? (
            <li className="story-scope-summary" aria-hidden="true">
              <p>{block.summary}</p>
            </li>
          ) : null}
        </ol>
      </div>
    </section>
  );
}

function Roadmap({ block, id }) {
  return (
    <section className="section section-alt" aria-labelledby={id}>
      <div className="container">
        <Heading block={block} id={id} />
        <ol className="milestones story-roadmap">
          {block.items.map((item) => (
            <li
              key={item.label}
              className={item.current ? "is-current" : item.done ? "is-done" : undefined}
            >
              <span className="milestone-dot" aria-hidden="true" />
              <span className="story-roadmap-tag">{item.tag}</span>
              {item.label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Split({ block, id, reverse }) {
  return (
    <section className="section section-alt" aria-labelledby={id}>
      <div className={`container story-split${reverse ? " is-reverse" : ""}`}>
        <figure className="story-figure">
          <img src={block.image.src} alt={block.image.alt} loading="lazy" decoding="async" />
        </figure>
        <div>
          <Heading block={block} id={id} />
          <Paragraphs items={block.paragraphs} />
          {block.chips ? (
            <ul className="story-chips">
              {block.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Features({ block, id }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container">
        <div className="story-split is-reverse story-split-top">
          <figure className="story-figure story-figure-tall">
            <img src={block.image.src} alt={block.image.alt} loading="lazy" decoding="async" />
          </figure>
          <div>
            <Heading block={block} id={id} />
            <Paragraphs items={block.paragraphs} />
            <p className="story-lead">{block.lead}</p>
            <ul className="story-features">
              {block.items.map((item) => (
                <li key={item.text}>
                  <Icon name={item.icon} />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="story-outro">{block.outro}</p>
      </div>
    </section>
  );
}

function Roles({ block, id }) {
  return (
    <section className="section section-alt" aria-labelledby={id}>
      <div className="container">
        <div className="story-split story-split-top">
          <figure className="story-figure">
            <img src={block.image.src} alt={block.image.alt} loading="lazy" decoding="async" />
          </figure>
          <div>
            <Heading block={block} id={id} />
            <Paragraphs items={block.paragraphs} />
          </div>
        </div>
        <p className="story-lead story-lead-center">{block.lead}</p>
        <ol className="story-roles">
          {block.items.map((item, i) => (
            <li key={item.title}>
              <div className="story-role-head">
                <Icon name={item.icon} />
                <span className="story-role-index">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <p className="story-outro">{block.outro}</p>
      </div>
    </section>
  );
}

function Privacy({ block, id }) {
  return (
    <section className="story-privacy" aria-labelledby={id}>
      <div className="container story-two-col">
        <div>
          <Heading block={block} id={id} light />
          <ul className="story-privacy-points">
            {block.items.map((item) => (
              <li key={item.text}>
                <Icon name={item.icon} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Paragraphs items={block.paragraphs} />
          <blockquote className="story-quote story-quote-light">
            <p>{block.quote}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Commitment({ block, id }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container story-two-col">
        <div>
          <Heading block={block} id={id} />
        </div>
        <div>
          <Paragraphs items={block.paragraphs} />
        </div>
      </div>
      <div className="container">
        <p className="story-closing">{block.closing}</p>
      </div>
    </section>
  );
}

export function StoryCta({ cta, href }) {
  const external = /^https?:/.test(href || "");
  return (
    <section className="story-cta" aria-labelledby="story-cta-title">
      <div
        className="hero-media"
        aria-hidden="true"
        style={{ backgroundImage: `url('${cta.image}')` }}
      />
      <div className="container story-cta-inner">
        <h2 className="cta-banner-title" id="story-cta-title">
          {cta.title}
        </h2>
        <p className="story-cta-text">{cta.text}</p>
        <a
          href={href || "#"}
          className="btn btn-light"
          {...(external ? { target: "_blank", rel: "noopener" } : {})}
        >
          {cta.button}
          <ArrowIcon />
        </a>
        <p className="story-cta-note">{cta.note}</p>
      </div>
    </section>
  );
}

export default function ProjectStory({ project, lang, galleryTitle }) {
  const blocks = project[lang].story;
  let splitCount = 0;
  return blocks.map((block, i) => {
    const id = `story-${i}`;
    switch (block.type) {
      case "conviction":
        return <Conviction key={id} block={block} id={id} />;
      case "split":
        splitCount += 1;
        return <Split key={id} block={block} id={id} reverse={splitCount % 2 === 0} />;
      case "features":
        return <Features key={id} block={block} id={id} />;
      case "roadmap":
        return <Roadmap key={id} block={block} id={id} />;
      case "scope":
        return <Scope key={id} block={block} id={id} />;
      case "roles":
        return <Roles key={id} block={block} id={id} />;
      case "privacy":
        return <Privacy key={id} block={block} id={id} />;
      case "commitment":
        return <Commitment key={id} block={block} id={id} />;
      case "gallery":
        return (
          <section key={id} className="section story-gallery" aria-label={galleryTitle}>
            <div className="container">
              <p className="eyebrow">{galleryTitle}</p>
              <ProjectGallery lang={lang} images={project.gallery} />
            </div>
          </section>
        );
      default:
        return null;
    }
  });
}
