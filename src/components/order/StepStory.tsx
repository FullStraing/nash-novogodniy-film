import {
  LANGUAGES,
  STORIES,
  type LanguageId,
  type StoryId,
} from "@/lib/catalog";
import { Chip, PrimaryButton, StepTitle } from "./ui";

interface Props {
  story: StoryId;
  language: LanguageId;
  onStory: (id: StoryId) => void;
  onLanguage: (id: LanguageId) => void;
  onNext: () => void;
}

export function StepStory({
  story,
  language,
  onStory,
  onLanguage,
  onNext,
}: Props) {
  return (
    <div className="space-y-6">
      <StepTitle
        kicker="Шаг 3 из 3"
        title="Сюжет уже выбран"
        sub="Можно оставить как есть или выбрать другой"
      />

      <div className="grid gap-2">
        {STORIES.map((s) => (
          <Chip
            key={s.id}
            active={story === s.id}
            onClick={() => onStory(s.id)}
          >
            <span className="flex items-center justify-between gap-3">
              <span>
                <span className="block font-bold">{s.title}</span>
                <span className="block text-sm text-muted">{s.text}</span>
              </span>
              {story === s.id && <span className="text-brand">✓</span>}
            </span>
          </Chip>
        ))}
      </div>

      <div>
        <p className="mb-2 text-sm text-muted">Язык озвучки</p>
        <div className="grid grid-cols-2 gap-2">
          {LANGUAGES.map((l) => (
            <Chip
              key={l.id}
              active={language === l.id}
              onClick={() => onLanguage(l.id)}
            >
              <span className="block text-center font-bold">{l.title}</span>
            </Chip>
          ))}
        </div>
      </div>

      <div className="sticky bottom-4 z-20">
        <PrimaryButton onClick={onNext}>Показать мою афишу ✨</PrimaryButton>
      </div>
    </div>
  );
}
