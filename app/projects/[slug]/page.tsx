import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '@/lib/portfolio';
import {Artwork} from '@/components/Artwork';
import Image from 'next/image';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projects.find(p=>p.slug===slug);return p?{title:p.title,description:p.summary}:{title:'Project not found'};}
export default async function CaseStudy({params}:Props){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();const next=projects[(projects.indexOf(p)+1)%projects.length];return <main id="main" className="wrap case-study"><Link className="text-link" href="/#projects">← All projects</Link><div className="case-header"><div className="eyebrow">PROJECT / {p.index} · {p.category}</div><h1>{p.title}</h1><p>{p.summary}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="case-visual project-visual">{p.image?<img src={p.image} alt={p.imageAlt||p.title}/>:<Artwork kind={p.visual}/>}<span className="project-category">{p.image?'Project photograph':'Conceptual illustration'}</span></div><div className="case-body"><aside><div className="eyebrow">PROJECT CONTEXT</div><h3>{p.subtitle}</h3><p>{p.state}</p>{p.links?.map(l=><a key={l.url} className="text-link" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</aside><div><section><div className="eyebrow">01 / THE CHALLENGE</div><h2>Problem & context</h2><p>{p.challenge}</p></section><section><div className="eyebrow">02 / ENGINEERING APPROACH</div><h2>Implementation</h2><ul>{p.approach.map(a=><li key={a}>{a}</li>)}</ul></section><section><div className="eyebrow">03 / OUTCOME</div><h2>Results & status</h2><p>{p.outcome}</p></section></div></div>
{p.gallery && p.gallery.length > 0 && (
  <section className="case-gallery">

    <div className="eyebrow">
      04 / PROJECT GALLERY
    </div>

    <h2>Engineering in practice.</h2>

    <p className="gallery-description">
      A visual look at the development, integration,
      field testing and demonstration of the project.
    </p>

    <div className="gallery-grid">

      {p.gallery.map((image) => (
        <figure
          className="gallery-item"
          key={image.src}
        >
          <a
            href={image.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View full-size image: ${image.alt}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
            />
          </a>

          <figcaption>
            {image.caption}
          </figcaption>
        </figure>
      ))}

    </div>

  </section>
)}


{p.galleryGroups && p.galleryGroups.length > 0 && (
  <section className="grouped-case-gallery">
    <p className="grouped-gallery-label">
      04 / PROJECT GALLERY
    </p>

    {p.galleryGroups.map((group) => (
      <div className="gallery-group" key={group.title}>

        <h2>{group.title}</h2>

        {group.description && (
          <p className="gallery-group-description">
            {group.description}
          </p>
        )}

        <div
          className={`grouped-gallery-grid columns-${group.columns}`}
        >
          {group.images.map((image) => (
            <figure
              className="grouped-gallery-item"
              key={image.src}
            >
              <a
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="grouped-gallery-image"
                style={{
                  aspectRatio: group.aspectRatio || '4 / 3',
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    group.columns === 1
                      ? '(max-width: 768px) 100vw, 800px'
                      : group.columns === 2
                        ? '(max-width: 600px) 100vw, 50vw'
                        : '(max-width: 600px) 100vw, 33vw'
                  }
                />
              </a>

              <figcaption>
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    ))}
  </section>
)}

{p.links && p.links.length > 0 && (
  <section className="project-press">
    <div className="press-section-label">
      EXTERNAL PRESS COVERAGE
    </div>

    <h2>In the media.</h2>

    <p className="press-description">
      Independent media coverage of the company and its technology.
    </p>

    <div className="press-links">
      {p.links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="press-card"
        >
          <div className="press-card-content">
            <span className="press-source">
              EXTERNAL ARTICLE
            </span>

            <h3>{link.label}</h3>

            <span className="press-read-more">
              Read the original article
            </span>
          </div>

          <span className="press-arrow">↗</span>
        </a>
      ))}
    </div>
  </section>
)}

<Link className="next-project" href={`/projects/${next.slug}`}><div><span className="eyebrow">NEXT PROJECT / {next.index}</span><h3>{next.title}</h3></div><span aria-hidden="true">↗</span></Link></main>}
