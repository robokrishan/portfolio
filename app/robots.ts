import type {MetadataRoute} from 'next';
import {profile} from '@/lib/portfolio';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/'},...(profile.website?{sitemap:`${profile.website}/sitemap.xml`}:{})};}
