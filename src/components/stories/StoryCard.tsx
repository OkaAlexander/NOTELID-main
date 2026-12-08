import Image from "next/image";
import { MapPin, Tag } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { SuccessStory } from "@/data/success-stories";

interface StoryCardProps {
  story: SuccessStory;
}

export function StoryCard({ story }: StoryCardProps) {
  return (
    <Card>
      <div className="relative aspect-[16/10]">
        <Image
          src={story.image}
          alt={`${story.name} - ${story.title}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5">
        <p className="text-xs text-slate-500 mb-2">{story.date}</p>
        <h3 className="text-lg font-semibold text-slate-900 mb-2 font-[family-name:var(--font-heading)]">
          {story.name} - {story.title}
        </h3>
        <div className="flex flex-wrap gap-3 mb-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} />
            {story.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Tag size={12} />
            {story.field}
          </span>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{story.story}</p>
      </div>
    </Card>
  );
}
