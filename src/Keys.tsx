import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;

    const [items, setItems] = useState<IItem[]>(initialData);
    const [id, setId] = useState<number | null>(null);
    const [value, setValue] = useState<string>('');

    const sorted = [...items].sort((a, b) => {
        return sorting === 'ASC' ? a.id - b.id : b.id - a.id;
    });

    // Обработик клика по имени
    const handleClick = (item: IItem) => {
        setId(item.id);
        setValue(item.name);
    };

    // Обработчик изменения input
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
    };

    // Обработка Enter и Escape
    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        id: number,
    ) => {
        if (e.key === 'Enter') {
            setItems((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, name: value } : item,
                ),
            );
            setId(null);
        } else if (e.key === 'Escape') {
            setId(null);
        }
    };

    return (
        <div>
            <ul>
                {sorted.map((item) => (
                    <li key={item.id}>
                        {id === item.id ? (
                            <input
                                autoFocus
                                value={value}
                                onChange={handleChange}
                                onKeyDown={(e) => handleKeyDown(e, item.id)}
                            />
                        ) : (
                            <span onClick={() => handleClick(item)}>
                                {item.name}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
