# Pruebas con POSTMAN

##  Listar Todos Los Pedidos
Obtiene una lista completa de todos los pedidos registrados en la base de datos.

<img width="1919" alt="Listar todos los pedidos" src="https://github.com/user-attachments/assets/b43306e9-748b-43ae-9866-8cb20fc3cb13" />

---

##  Crear Pedido
Crea un nuevo pedido con los datos proporcionados.

<img width="1168" alt="Crear pedido" src="https://github.com/user-attachments/assets/1717f2a4-7119-4d3a-ae71-2b9d894df609" />

---

##  Buscar Pedido Por Nombre
Busca pedidos filtrados por el nombre del cliente.

<img width="983" alt="Buscar por nombre" src="https://github.com/user-attachments/assets/334eb9e8-33fa-4254-be10-33fffafc2870" />

---

##  Obtener Por Estado De Pago
Filtra pedidos según su estado de pago (pagado/no pagado).

<img width="755" alt="Filtrar por estado de pago" src="https://github.com/user-attachments/assets/d0ca697d-9e52-4097-b56d-f0b626e4b6c6" />

---

##  Obtener por ID
Busca un pedido específico utilizando su ID único.

<img width="702" alt="Buscar por ID" src="https://github.com/user-attachments/assets/e3a146ab-0517-45af-9fd7-f4e0ea8e4f8e" />

---

##  Crear Pedido No Pagado
Ejemplo de creación de un pedido con estado "NO PAGADO".

<img width="624" alt="Crear pedido no pagado" src="https://github.com/user-attachments/assets/af74285f-1d55-4107-b53c-b770363d9fa5" />

---

##  Editar Pedido
Modifica los datos de un pedido existente.

<img width="803" alt="Editar pedido" src="https://github.com/user-attachments/assets/42ef3a89-934b-4cce-8f87-fecf3ccbe845" />

---

##  Eliminar Pedido
Elimina un pedido de la base de datos (no requiere cuerpo en la petición).

<img width="1024" alt="Eliminar pedido" src="https://github.com/user-attachments/assets/27f648ed-1ec9-4d33-a8a3-0b1954305261" />

---

##  Resumen de Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/pedidos` | Lista todos los pedidos |
| GET | `/api/v1/pedidos?nombre=...` | Busca por nombre |
| GET | `/api/v1/pedidos?pagado=...` | Filtra por estado de pago |
| GET | `/api/v1/pedidos/:id` | Obtiene un pedido por ID |
| POST | `/api/v1/pedidos` | Crea un nuevo pedido |
| PATCH | `/api/v1/pedidos/:id` | Edita un pedido existente |
| DELETE | `/api/v1/pedidos/:id` | Elimina un pedido |
