'use client';

import React, { useState, useCallback } from 'react';
import { Modal, Button, Input } from '@/components';
import { Fund } from '@/services/fundsService';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { debounce } from '@/lib/utils';
import { buyFund } from '@/services/fundsService';
import { useMutation } from '@tanstack/react-query';

interface FormData {
  amount?: string;
  units: string;
}

export default function BuyFund({ fund }: { fund: Fund }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [purchaseData, setPurchaseData] = useState<FormData | null>(null);
  const MAX_AMOUNT = 10000; // 10.000 € máximo

  // Schema de validación con Yup
  const validationSchema = yup.object({
    amount: yup
      .number()
      .typeError('El monto debe ser un número válido')
      .positive('El monto debe ser mayor a 0')
      .max(MAX_AMOUNT, `No puedes invertir más de ${fund.currency} ${MAX_AMOUNT.toLocaleString()}`)
      .nullable(),
    units: yup
      .number()
      .transform((value, originalValue) => {
        if (originalValue === '' || originalValue === null) return null;
        return Number(originalValue);
      })
      .typeError('La cantidad debe ser un número válido')
      .positive('La cantidad debe ser mayor a 0')
      .max(
        MAX_AMOUNT / fund.value,
        `No puedes comprar más de ${(MAX_AMOUNT / fund.value).toFixed(2)} unidades`
      )
      .nullable(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    setValue,
    trigger,
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema) as any,
    mode: 'onChange',
  });

  const { mutate: buyFundMutation, isPending } = useMutation({
    mutationFn: (data: FormData) => buyFund(fund.id, Number(data.units)),
    onSuccess: (_, data) => {
      setPurchaseData(data);
      setIsSuccessOpen(true);
      closeModal();
    },
    onError: (error) => {
      alert(error.message);
      console.error('Error buying fund:', error);
    },
  });

  // Calcular unidades basado en el monto
  const calculateUnits = useCallback(
    debounce((value: string) => {
      if (value && fund.value) {
        const amountValue = parseFloat(value);
        if (!isNaN(amountValue) && amountValue > 0 && amountValue <= MAX_AMOUNT) {
          const calculatedUnits = (amountValue / fund.value).toFixed(2);
          setValue('units', calculatedUnits);
          trigger('units');
        }
      }
    }, 500),
    [fund.value, setValue, trigger]
  );

  // Calcular monto basado en las unidades
  const calculateAmount = useCallback(
    debounce((value: string) => {
      if (value && fund.value) {
        const unitsValue = parseFloat(value);
        if (!isNaN(unitsValue) && unitsValue > 0) {
          const calculatedAmount = (unitsValue * fund.value).toFixed(2);
          // Solo actualizar si no excede el monto máximo
          if (parseFloat(calculatedAmount) <= MAX_AMOUNT) {
            setValue('amount', calculatedAmount);
            trigger('amount');
          }
        }
      }
    }, 500),
    [fund.value, setValue, trigger]
  );

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    reset();
  };

  const onSubmit = (data: any) => {
    buyFundMutation(data);
  };

  const closeSuccessModal = () => {
    setIsSuccessOpen(false);
    setPurchaseData(null);
  };

  return (
    <div>
      <Button className='w-full' onClick={openModal}>
        Comprar fondo
      </Button>

      {/* Modal de compra */}
      <Modal isOpen={isOpen} onClose={closeModal} title={`Compra de ${fund.name}`} size='lg'>
        <div className='space-y-4'>
          <p className='text-gray-600'>Complete los datos para comprar {fund.name}</p>

          <div className='bg-blue-50 p-3 rounded-lg'>
            <p className='text-sm text-blue-800'>
              <strong>Valor por unidad:</strong> {fund.currency} {fund.value?.toFixed(2)}
            </p>
            <p className='text-sm text-blue-800 mt-1'>
              <strong>Monto máximo permitido:</strong> {fund.currency} {MAX_AMOUNT.toLocaleString()}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
            <div className='space-y-2'>
              <Input
                label={`Monto a invertir (${fund.currency})`}
                type='number'
                step='0.01'
                min='0.01'
                placeholder='Ingrese el monto'
                error={errors.amount}
                {...register('amount', {
                  onChange: (e) => calculateUnits(e.target.value),
                })}
              />
            </div>

            <div className='space-y-2'>
              <Input
                label='Cantidad de unidades'
                type='number'
                placeholder='Ingrese la cantidad de unidades'
                error={errors.units}
                step='0.01'
                {...register('units', {
                  onChange: (e) => calculateAmount(e.target.value),
                })}
              />
            </div>

            <div className='flex justify-end space-x-3 pt-4'>
              <Button type='button' variant='outline' onClick={closeModal}>
                Cancelar
              </Button>
              <Button type='submit' disabled={!isValid || isPending}>
                Confirmar Compra
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Modal de confirmación exitosa */}
      <Modal isOpen={isSuccessOpen} onClose={closeSuccessModal} title='Compra Exitosa' size='sm'>
        <div className='text-center space-y-4'>
          <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto'>
            <svg
              className='w-8 h-8 text-green-600'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M5 13l4 4L19 7'
              />
            </svg>
          </div>
          <h3 className='text-lg font-semibold text-gray-900'>¡Compra realizada con éxito!</h3>
          <div className='bg-gray-50 p-4 rounded-lg space-y-2 text-sm'>
            <div className='flex justify-between'>
              <span className='text-gray-600'>Fondo:</span>
              <span className='font-medium'>{fund.name}</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-gray-600'>Unidades:</span>
              <span className='font-medium'>{purchaseData?.units}</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-gray-600'>Monto total:</span>
              <span className='font-medium'>
                {fund.currency} {purchaseData?.amount}
              </span>
            </div>
            <div className='flex justify-between'>
              <span className='text-gray-600'>Valor por unidad:</span>
              <span className='font-medium'>
                {fund.currency} {fund.value?.toFixed(2)}
              </span>
            </div>
          </div>

          <p className='text-sm text-gray-600'>Tu compra ha sido procesada correctamente.</p>

          <Button onClick={closeSuccessModal} className='w-full'>
            Entendido
          </Button>
        </div>
      </Modal>
    </div>
  );
}
