'use client';
import { useState } from 'react';
import { X, Upload, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { mockSuppliers, mockExpenseAreas } from '@/src/lib/data/mockData';

interface CreatePayableAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function CreatePayableAccountModal({ 
  isOpen, 
  onClose, 
  onSubmit 
}: CreatePayableAccountModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    invoiceNumber: '',
    generationDate: new Date().toISOString().split('T')[0],
    supplierId: '',
    expenseAreaId: '',
    amount: '',
    description: '',
    dueDate: '',
    priority: 'Pendiente',
    type: 'Normal',
    paymentTerms: '',
    contactInfo: '',
    observations: '',
    isRecurring: false,
    recurrencePeriod: null as 'semanal' | 'mensual' | null,
    invoiceFile: null as File | null
  });

  const steps = [
    'Información Básica',
    'Detalles Financieros',
    'Documentos',
    'Confirmación'
  ];

  const resetForm = () => {
    setCurrentStep(0);
    setFormData({
      invoiceNumber: '',
      generationDate: new Date().toISOString().split('T')[0],
      supplierId: '',
      expenseAreaId: '',
      amount: '',
      description: '',
      dueDate: '',
      priority: 'Pendiente',
      type: 'Normal',
      paymentTerms: '',
      contactInfo: '',
      observations: '',
      isRecurring: false,
      recurrencePeriod: null,
      invoiceFile: null
    });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
    resetForm();
    onClose();
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 0:
        return formData.invoiceNumber && formData.supplierId && formData.expenseAreaId && formData.generationDate && formData.type;
      case 1:
        return formData.amount && formData.description && formData.dueDate;
      case 2:
        return formData.invoiceFile !== null;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const selectedSupplier = mockSuppliers.find(s => s.id === formData.supplierId);
  const selectedArea = mockExpenseAreas.find(a => a.id === formData.expenseAreaId);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Nueva Cuenta por Pagar
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute right-4 top-4"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className={`
                flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
                ${index <= currentStep 
                  ? 'text-white' 
                  : 'bg-gray-200 text-gray-600'
                }
              `}
              style={{
                backgroundColor: index <= currentStep ? '#1f9c94' : undefined
              }}
              >
                {index < currentStep ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className={`
                  w-12 h-px ml-2
                  ${index < currentStep ? 'bg-teal-600' : 'bg-gray-300'}
                `} />
              )}
            </div>
          ))}
        </div>

        {/* Step 0: Información Básica */}
        {currentStep === 0 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="invoiceNumber">Número de Factura *</Label>
              <Input
                id="invoiceNumber"
                value={formData.invoiceNumber}
                onChange={(e) => setFormData(prev => ({ ...prev, invoiceNumber: e.target.value }))}
                placeholder="Ej: F-2025-001"
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="generationDate">Fecha de Generación *</Label>
                <Input
                  id="generationDate"
                  type="date"
                  value={formData.generationDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, generationDate: e.target.value }))}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="type">Tipo de Factura *</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Anticipo">Anticipo</SelectItem>
                    <SelectItem value="Recarga">Recarga</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="supplier">Proveedor *</Label>
              <Select 
                value={formData.supplierId} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, supplierId: value }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Seleccionar proveedor" />
                </SelectTrigger>
                <SelectContent>
                  {mockSuppliers.map((supplier) => (
                    <SelectItem key={supplier.id} value={supplier.id}>
                      <div>
                        <div className="font-medium">{supplier.name}</div>
                        <div className="text-sm text-gray-500">{supplier.nit}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="expenseArea">Área de Gasto *</Label>
              <Select 
                value={formData.expenseAreaId} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, expenseAreaId: value }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Seleccionar área" />
                </SelectTrigger>
                <SelectContent>
                  {mockExpenseAreas.map((area) => (
                    <SelectItem key={area.id} value={area.id}>
                      {area.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="contactInfo">Información de Contacto del Proveedor</Label>
              <Textarea
                id="contactInfo"
                value={formData.contactInfo}
                onChange={(e) => setFormData(prev => ({ ...prev, contactInfo: e.target.value }))}
                placeholder="Teléfono, email adicional, persona de contacto..."
                className="mt-1"
                rows={2}
              />
            </div>
          </div>
        )}

        {/* Step 1: Detalles Financieros */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="amount">Monto *</Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                placeholder="0"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="description">Descripción *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describir el concepto de la factura"
                className="mt-1"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dueDate">Fecha de Vencimiento *</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="priority">Prioridad</Label>
                <Select 
                  value={formData.priority} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Urgente">Urgente</SelectItem>
                    <SelectItem value="Importante">Importante</SelectItem>
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="paymentTerms">Términos de Pago</Label>
              <Select 
                value={formData.paymentTerms} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, paymentTerms: value }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Seleccionar términos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inmediato">Pago Inmediato</SelectItem>
                  <SelectItem value="15_dias">15 días</SelectItem>
                  <SelectItem value="30_dias">30 días</SelectItem>
                  <SelectItem value="45_dias">45 días</SelectItem>
                  <SelectItem value="60_dias">60 días</SelectItem>
                  <SelectItem value="90_dias">90 días</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="recurring"
                checked={formData.isRecurring}
                onCheckedChange={(checked) => setFormData(prev => ({ 
                  ...prev, 
                  isRecurring: !!checked,
                  recurrencePeriod: checked ? 'mensual' : null
                }))}
              />
              <Label htmlFor="recurring">Factura recurrente</Label>
            </div>

            {formData.isRecurring && (
              <div>
                <Label htmlFor="recurrence">Período de Recurrencia</Label>
                <Select 
                  value={formData.recurrencePeriod || ''} 
                  onValueChange={(value) => setFormData(prev => ({ 
                    ...prev, 
                    recurrencePeriod: value as 'semanal' | 'mensual' 
                  }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seleccionar período" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="semanal">Semanal</SelectItem>
                    <SelectItem value="mensual">Mensual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div>
              <Label htmlFor="observations">Observaciones Adicionales</Label>
              <Textarea
                id="observations"
                value={formData.observations}
                onChange={(e) => setFormData(prev => ({ ...prev, observations: e.target.value }))}
                placeholder="Notas especiales, condiciones particulares..."
                className="mt-1"
                rows={3}
              />
            </div>
          </div>
        )}

        {/* Step 2: Documentos */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="invoice-file">Archivo de Factura (PDF) *</Label>
              <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = '.pdf';
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) {
                          setFormData(prev => ({ ...prev, invoiceFile: file }));
                        }
                      };
                      input.click();
                    }}
                  >
                    Seleccionar Archivo PDF
                  </Button>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Solo archivos PDF hasta 10MB
                </p>
              </div>
              
              {formData.invoiceFile && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                      <span className="text-red-600 text-xs font-bold">PDF</span>
                    </div>
                    <span className="text-sm font-medium">{formData.invoiceFile.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, invoiceFile: null }))}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Confirmación */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Confirmar Información</h3>
            
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Número de Factura</Label>
                    <p className="font-semibold">{formData.invoiceNumber}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Proveedor</Label>
                    <p className="font-semibold">{selectedSupplier?.name}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Área de Gasto</Label>
                    <p className="font-semibold">{selectedArea?.name}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Tipo</Label>
                    <Badge 
                      className={
                        formData.type === 'Anticipo' ? 'bg-purple-500 text-white' :
                        formData.type === 'Recarga' ? 'bg-orange-500 text-white' : 'bg-blue-500 text-white'
                      }
                    >
                      {formData.type}
                    </Badge>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Monto</Label>
                    <p className="font-semibold text-green-600">
                      {new Intl.NumberFormat('es-CO', {
                        style: 'currency',
                        currency: 'COP',
                        minimumFractionDigits: 0
                      }).format(Number(formData.amount || 0))}
                    </p>
                  </div>
                  
                  <div className="col-span-2">
                    <Label className="text-sm font-medium text-gray-600">Descripción</Label>
                    <p>{formData.description}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Fecha de Generación</Label>
                    <p>{new Date(formData.generationDate).toLocaleDateString('es-CO')}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Vencimiento</Label>
                    <p>{new Date(formData.dueDate).toLocaleDateString('es-CO')}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Prioridad</Label>
                    <Badge 
                      className={
                        formData.priority === 'Urgente' ? 'bg-red-500 text-white' :
                        formData.priority === 'Importante' ? 'text-black' : 'text-white'
                      }
                      style={{
                        backgroundColor: formData.priority === 'Importante' ? '#fbc33c' : 
                                         formData.priority === 'Pendiente' ? '#1f9c94' : undefined
                      }}
                    >
                      {formData.priority}
                    </Badge>
                  </div>
                  
                  {formData.isRecurring && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Recurrencia</Label>
                      <Badge className="bg-indigo-500 text-white">
                        {formData.recurrencePeriod === 'semanal' ? 'Semanal' : 'Mensual'}
                      </Badge>
                    </div>
                  )}
                  
                  {formData.paymentTerms && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Términos de Pago</Label>
                      <p>{formData.paymentTerms.replace('_', ' ').replace('dias', 'días')}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {(formData.contactInfo || formData.observations) && (
              <Card>
                <CardContent className="p-6">
                  {formData.contactInfo && (
                    <div className="mb-4">
                      <Label className="text-sm font-medium text-gray-600">Información de Contacto</Label>
                      <p className="text-sm">{formData.contactInfo}</p>
                    </div>
                  )}
                  {formData.observations && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Observaciones</Label>
                      <p className="text-sm">{formData.observations}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {formData.invoiceFile && (
              <Card>
                <CardContent className="p-4">
                  <Label className="text-sm font-medium text-gray-600">Archivo Adjunto</Label>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                      <span className="text-red-600 text-xs font-bold">PDF</span>
                    </div>
                    <span className="text-sm">{formData.invoiceFile.name}</span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Anterior
          </Button>

          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
            
            {currentStep < steps.length - 1 ? (
              <Button 
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                style={{ backgroundColor: '#1f9c94' }}
                className="text-white hover:opacity-90"
              >
                Siguiente
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit}
                style={{ backgroundColor: '#fbc33c', color: 'black' }}
                className="hover:opacity-90"
              >
                <Check className="mr-2 h-4 w-4" />
                Crear Cuenta
              </Button>
            )}
          </div>
        </div>

        {/* Step Content for other steps */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="amount">Monto *</Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                placeholder="0"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="description">Descripción *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describir el concepto de la factura"
                className="mt-1"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dueDate">Fecha de Vencimiento *</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="priority">Prioridad</Label>
                <Select 
                  value={formData.priority} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Urgente">Urgente</SelectItem>
                    <SelectItem value="Importante">Importante</SelectItem>
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Tipo de Factura</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Anticipo">Anticipo</SelectItem>
                    <SelectItem value="Recarga">Recarga</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2 mt-6">
                <Checkbox
                  id="recurring"
                  checked={formData.isRecurring}
                  onCheckedChange={(checked) => setFormData(prev => ({ 
                    ...prev, 
                    isRecurring: !!checked,
                    recurrencePeriod: checked ? 'mensual' : null
                  }))}
                />
                <Label htmlFor="recurring">Factura recurrente</Label>
              </div>
            </div>

            {formData.isRecurring && (
              <div>
                <Label htmlFor="recurrence">Período de Recurrencia</Label>
                <Select 
                  value={formData.recurrencePeriod || ''} 
                  onValueChange={(value) => setFormData(prev => ({ 
                    ...prev, 
                    recurrencePeriod: value as 'semanal' | 'mensual' 
                  }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seleccionar período" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="semanal">Semanal</SelectItem>
                    <SelectItem value="mensual">Mensual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}