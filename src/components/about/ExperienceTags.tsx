'use client';

import { useEffect, useState } from 'react';
import { Chip } from '../ui/Chip';
import Modal from '../ui/Modal';

export default function ExperienceTags({ tags }: { tags: string[] }) {
  const [limit, setLimit] = useState(2);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const apply = () => setLimit(mq.matches ? 4 : 2);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const visible = tags.slice(0, limit);
  const rest = tags.length - visible.length;

  return (
    <Modal>
      <div className="flex flex-wrap items-center gap-2 mt-3">
        {visible.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}

        {rest > 0 && (
          <Modal.Open opens="tags">
            <button>
              <Chip className="cursor-pointer">+{rest}</Chip>
            </button>
          </Modal.Open>
        )}
      </div>

      <Modal.Window name="tags">
        <TagsList tags={tags} />
      </Modal.Window>
    </Modal>
  );
}

type TagsListProps = {
  tags: string[];
};

function TagsList({ tags }: TagsListProps) {
  return (
    <div dir="ltr" className="flex max-w-md flex-wrap justify-center gap-2">
      {tags.map((t) => (
        <Chip key={t}>{t}</Chip>
      ))}
    </div>
  );
}
