import { User, Supplier, PayableAccount, ExpenseArea, Notification } from '@/src/types/models';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'María González',
    email: 'maria.gonzalez@empresa.com',
    role: 'ejecutor',
    areaIds: ['1', '2']
  },
  {
    id: '2',
    name: 'Carlos Ramírez',
    email: 'carlos.ramirez@empresa.com',
    role: 'contabilidad',
    areaIds: []
  },
  {
    id: '3',
    name: 'Ana Martínez',
    email: 'ana.martinez@empresa.com',
    role: 'tesoreria',
    areaIds: []
  },
  {
    id: '4',
    name: 'Roberto Silva',
    email: 'roberto.silva@empresa.com',
    role: 'gerencia',
    areaIds: ['1', '2', '3']
  }
];

export const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'Transportes Bogotá S.A.S',
    nit: '900123456-1',
    contactEmail: 'facturacion@transportesbogota.com',
    bankInformation: {
      bank: 'Bancolombia',
      accountType: 'corriente',
      accountNumber: '12345678901'
    },
    creditInFavorOfCompany: 0
  },
  {
    id: '2',
    name: 'Suministros Industriales LTDA',
    nit: '800234567-2',
    contactEmail: 'cuentas@suministros.com',
    bankInformation: {
      bank: 'Banco de Bogotá',
      accountType: 'ahorros',
      accountNumber: '23456789012'
    },
    creditInFavorOfCompany: 150000
  },
  {
    id: '3',
    name: 'Servicios Logísticos del Caribe',
    nit: '900345678-3',
    contactEmail: 'factures@logisticacaribe.com',
    bankInformation: {
      bank: 'Davivienda',
      accountType: 'corriente',
      accountNumber: '34567890123'
    },
    creditInFavorOfCompany: 0
  },
  {
    id: '4',
    name: 'Tecnología y Sistemas S.A.',
    nit: '830456789-4',
    contactEmail: 'pagos@tecnosistemas.com',
    bankInformation: {
      bank: 'BBVA',
      accountType: 'corriente',
      accountNumber: '45678901234'
    },
    creditInFavorOfCompany: 75000
  },
  {
    id: '5',
    name: 'Construcciones del Valle LTDA',
    nit: '900567890-5',
    contactEmail: 'administracion@construccionesvalle.com',
    bankInformation: {
      bank: 'Banco Popular',
      accountType: 'corriente',
      accountNumber: '56789012345'
    },
    creditInFavorOfCompany: 0
  }
];

export const mockExpenseAreas: ExpenseArea[] = [
  {
    id: '1',
    name: 'Logística',
    budget: 50000000,
    spent: 35000000,
    committed: 8000000
  },
  {
    id: '2',
    name: 'Operaciones',
    budget: 75000000,
    spent: 45000000,
    committed: 12000000
  },
  {
    id: '3',
    name: 'Comercial',
    budget: 30000000,
    spent: 18000000,
    committed: 5000000
  },
  {
    id: '4',
    name: 'Tecnología',
    budget: 40000000,
    spent: 25000000,
    committed: 7000000
  }
];

export const mockPayableAccounts: PayableAccount[] = [
  {
    id: '1',
    invoiceNumber: 'F-2025-001',
    supplierId: '1',
    assignedExecutiveId: '1',
    expenseAreaId: '1',
    paymentOrderId: null,
    generationDate: '2025-01-15',
    dueDate: '2025-02-14',
    amount: 2500000,
    description: 'Transporte de mercancía enero 2025',
    invoiceUrl: '/documents/F-2025-001.pdf',
    status: 'por_causar',
    priority: 'Urgente',
    type: 'Normal',
    isRecurring: true,
    recurrencePeriod: 'mensual',
    paymentReceiptUrl: null
  },
  {
    id: '2',
    invoiceNumber: 'F-2025-002',
    supplierId: '2',
    assignedExecutiveId: '1',
    expenseAreaId: '2',
    paymentOrderId: 'PO-001',
    generationDate: '2025-01-16',
    dueDate: '2025-02-15',
    amount: 1800000,
    description: 'Suministros oficina',
    invoiceUrl: '/documents/F-2025-002.pdf',
    status: 'procesando',
    priority: 'Importante',
    type: 'Normal',
    isRecurring: false,
    recurrencePeriod: null,
    paymentReceiptUrl: null
  },
  {
    id: '3',
    invoiceNumber: 'A-2025-001',
    supplierId: '3',
    assignedExecutiveId: '1',
    expenseAreaId: '1',
    paymentOrderId: 'PO-002',
    generationDate: '2025-01-17',
    dueDate: '2025-01-25',
    amount: 5000000,
    description: 'Anticipo proyecto logístico Q1',
    invoiceUrl: '/documents/A-2025-001.pdf',
    status: 'procesando',
    priority: 'Urgente',
    type: 'Anticipo',
    isRecurring: false,
    recurrencePeriod: null,
    paymentReceiptUrl: null
  },
  {
    id: '4',
    invoiceNumber: 'F-2025-003',
    supplierId: '4',
    assignedExecutiveId: '1',
    expenseAreaId: '4',
    paymentOrderId: null,
    generationDate: '2025-01-18',
    dueDate: '2025-02-17',
    amount: 3200000,
    description: 'Licencias software empresarial',
    invoiceUrl: '/documents/F-2025-003.pdf',
    status: 'por_pagar',
    priority: 'Importante',
    type: 'Normal',
    isRecurring: true,
    recurrencePeriod: 'mensual',
    paymentReceiptUrl: null
  },
  {
    id: '5',
    invoiceNumber: 'F-2025-004',
    supplierId: '5',
    assignedExecutiveId: '1',
    expenseAreaId: '3',
    paymentOrderId: null,
    generationDate: '2025-01-19',
    dueDate: '2025-03-01',
    amount: 850000,
    description: 'Mantenimiento infraestructura',
    invoiceUrl: '/documents/F-2025-004.pdf',
    status: 'por_pagar',
    priority: 'Pendiente',
    type: 'Normal',
    isRecurring: false,
    recurrencePeriod: null,
    paymentReceiptUrl: null
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    title: 'Factura próxima a vencer',
    message: 'La factura F-2025-001 vence en 3 días',
    type: 'warning',
    read: false,
    createdAt: '2025-01-20T10:30:00Z',
    actionUrl: '/dashboard?filter=F-2025-001'
  },
  {
    id: '2',
    userId: '1',
    title: 'Orden de pago creada',
    message: 'Se ha creado la orden PO-002',
    type: 'success',
    read: false,
    createdAt: '2025-01-20T09:15:00Z',
    actionUrl: '/dashboard?order=PO-002'
  },
  {
    id: '3',
    userId: '2',
    title: 'Cuenta requiere causación',
    message: 'Nueva cuenta por causar: F-2025-001',
    type: 'info',
    read: true,
    createdAt: '2025-01-19T14:20:00Z',
    actionUrl: '/dashboard?status=por_causar'
  }
];