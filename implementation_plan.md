# Rebranding to Demo Banquetería

The goal is to remove all references to "Verde Lavanda" and transform the application into a generic catering demo named "Demo Banquetería".

## Proposed Changes

### Configuration
#### [MODIFY] [package.json](file:///c:/Users/diego/Desktop/verdelavanda/package.json)
- Update `name` to `demo-banqueteria`.

### Public Assets
#### [MODIFY] [index.html](file:///c:/Users/diego/Desktop/verdelavanda/index.html)
- Update `<title>` to `Demo Banquetería`.

### Components

#### [MODIFY] [Navbar.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/components/Navbar.jsx)
- Change logo text from "Verde Lavanda" to "Demo Banquetería".

#### [MODIFY] [App.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/App.jsx)
- Update Footer brand name to "Demo Banquetería".
- Update Footer contact email to `hola@demobanqueteria.cl`.
- Update Footer copyright text.

#### [MODIFY] [Cart.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/components/Cart.jsx)
- Update WhatsApp message template to start with `Hola Demo Banquetería...`.

#### [MODIFY] [Hero.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/components/Hero.jsx)
- Update "Catering Premium en Concepción" to "Catering Premium para Eventos".

## Verification Plan

### Manual Verification
- Run `npm run dev` and check:
    - Browser tab title.
    - Navbar logo.
    - Footer text and email.
    - "Solicitar" workflow (WhatsApp link message content).
