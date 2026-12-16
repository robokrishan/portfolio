import type {MetadataRoute} from 'next';
import {profile,projects} from '@/lib/portfolio';
export default function sitemap():MetadataRoute.Sitemap {if(!profile.website)return [];return [{url:profile.website},...projects.map(p=>({url:`${profile.website}/projects/${p.slug}`}))];}
