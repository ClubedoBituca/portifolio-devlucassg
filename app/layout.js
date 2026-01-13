// app/layout.js

export const metadata = {
  title: 'Meu Portfólio',
  description: 'Criado com Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        {/* O children aqui é onde o conteúdo do seu page.js será inserido */}
        {children}
      </body>
    </html>
  )
}