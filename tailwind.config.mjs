/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            fontFamily: {
                // Roboto - идеален для основного текста благодаря своей читаемости.
                sans: ['Roboto', 'sans-serif'],
                // Manrope - современный, чистый шрифт, отлично подходящий для заголовков.
                heading: ['Manrope', 'sans-serif'],
            },
            colors: {
                // 1. ОСНОВНОЙ ЦВЕТ БРЕНДА
                // Это единственное значение, которое вы будете менять для каждого клиента.
                'brand-primary': 'var(--color-primary)',
                // 2. НЕЙТРАЛЬНАЯ ШКАЛА
                // Эта палитра остается неизменной и обеспечивает чистоту дизайна.
                'neutral-50': '#f8f9fa', // Очень светлый фон
                'neutral-100': '#e9ecef', // Светлые границы, фон для секций
                'neutral-300': '#ced4da', // Обычные границы, разделители
                'neutral-500': '#6c757d', // Второстепенный текст (подписи, мета-инфо)
                'neutral-700': '#495057', // Основной текст
                'neutral-900': '#212529', // Заголовки, самый темный текст
                // 3. ФУНКЦИОНАЛЬНЫЕ ЦВЕТА
                // Для сообщений пользователю.
                'functional-success': '#198754', // Зеленый
                'functional-error': '#dc3545', // Красный
                'functional-warning': '#ffc107', // Желтый
            },
        },
    },
    plugins: [],
}