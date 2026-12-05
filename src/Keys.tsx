import { useState } from 'react';
import type { IItem } from './index';

function EditableItem({ item }: { item: IItem }) {
    const [name, setName] = useState(item.name);
    const [draft, setDraft] = useState<string | null>(null);

    return (
        <li>
            {draft === null ? (
                <button type="button" onClick={() => setDraft(name)}>
                    {name}
                </button>
            ) : (
                <input
                    aria-label="Имя"
                    autoFocus
                    value={draft}
                    onChange={(event) => setDraft(event.currentTarget.value)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            setName(draft);
                            setDraft(null);
                        } else if (event.key === 'Escape') {
                            setDraft(null);
                        }
                    }}
                />
            )}
        </li>
    );
}

export function Keys({
    initialData,
    sorting,
}: {
    initialData: IItem[];
    sorting: 'ASC' | 'DESC';
}) {
    const direction = sorting === 'ASC' ? 1 : -1;
    const sortedItems = [...initialData].sort((a, b) => direction * (a.id - b.id));

    return (
        <ul>
            {sortedItems.map((item) => (
                <EditableItem key={item.id} item={item} />
            ))}
        </ul>
    );
}
