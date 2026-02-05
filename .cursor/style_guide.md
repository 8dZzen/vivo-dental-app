# ViVo Dental - Style Guide

## Кольорова Палітра

### Primary (Основний)
```css
--primary-500: #4CAF50;  /* Головний зелений */
--primary-400: #66BB6A;  /* Hover стан */
--primary-600: #43A047;  /* Active стан */
--primary-50:  #E8F5E9;  /* Фон активного елемента */
--primary-100: #C8E6C9;  /* Світлий акцент */
```

### Neutral (Нейтральні)
```css
--gray-50:  #F8FAFC;  /* Фон сторінки */
--gray-100: #F1F5F9;  /* Фон секцій */
--gray-200: #E2E8F0;  /* Бордери */
--gray-400: #94A3B8;  /* Плейсхолдери */
--gray-500: #64748B;  /* Вторинний текст */
--gray-600: #475569;  /* Основний текст (світлий) */
--gray-700: #334155;  /* Основний текст */
--gray-900: #1E293B;  /* Заголовки */
```

### Accent (Акцентні)
```css
--red-500:    #EF4444;  /* Помилки, видалення */
--yellow-500: #EAB308;  /* Попередження */
--blue-500:   #3B82F6;  /* Інформація */
--purple-500: #8B5CF6;  /* В процесі */
```

### Кольори карток записів
```css
--card-yellow:  #FFF9C4;  /* Консультація */
--card-green:   #C8E6C9;  /* Лікування */
--card-blue:    #BBDEFB;  /* Профілактика */
--card-pink:    #F8BBD9;  /* Хірургія */
--card-orange:  #FFE0B2;  /* Ортодонтія */
```

---

## Типографіка

### Шрифт
```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### Розміри
| Елемент | Розмір | Вага |
|---------|--------|------|
| H1 (Заголовок сторінки) | 24px | 700 (bold) |
| H2 (Секція) | 20px | 600 (semibold) |
| H3 (Картка) | 16px | 600 (semibold) |
| Body | 14px | 400 (regular) |
| Small | 12px | 400 (regular) |
| Micro | 10px | 500 (medium) |

---

## Відступи та Розміри

### Spacing Scale
```css
--spacing-1: 4px;
--spacing-2: 8px;
--spacing-3: 12px;
--spacing-4: 16px;
--spacing-5: 20px;
--spacing-6: 24px;
--spacing-8: 32px;
```

### Border Radius
```css
--radius-sm: 4px;   /* Малі елементи */
--radius-md: 8px;   /* Кнопки, інпути */
--radius-lg: 12px;  /* Картки */
--radius-xl: 16px;  /* Модалки */
--radius-2xl: 24px; /* Великі панелі */
```

---

## Компоненти

### Кнопки

```jsx
// Primary Button
<button className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors">
  Зберегти
</button>

// Secondary Button
<button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
  Скасувати
</button>

// Danger Button
<button className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors">
  Видалити
</button>
```

### Інпути
```jsx
<input className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
```

### Картки
```jsx
<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
  {/* content */}
</div>
```

---

## Принципи Дизайну

### 1. "Повітряний" Дизайн
- Багато білого простору
- Мінімалістичні елементи
- Легкі тіні (`shadow-sm`)

### 2. Скруглені Кути
- Всі елементи мають `border-radius`
- Кнопки: `rounded-lg` (8px)
- Картки: `rounded-xl` (12px)
- Модалки: `rounded-2xl` (16px)

### 3. Subtle Borders
- Використовуємо `border-gray-100` або `border-gray-200`
- Не використовуємо чорні бордери

### 4. Hover States
- Всі інтерактивні елементи мають hover
- Кнопки: зміна кольору фону
- Картки: `hover:shadow-md`

### 5. Анімації
```css
.animate-scale-in {
  animation: scale-in 0.2s ease-out;
}

.animate-fade-in {
  animation: fade-in 0.2s ease-out;
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out;
}
```

---

## Іконки

Використовуємо **Lucide React**:
```jsx
import { Calendar, Users, Settings, Plus, Search } from 'lucide-react';

// Стандартний розмір
<Calendar size={20} />

// Малий розмір
<Calendar size={16} />

// З кольором
<Calendar size={20} className="text-green-500" />
```
