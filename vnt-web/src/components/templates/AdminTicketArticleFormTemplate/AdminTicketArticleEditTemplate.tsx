'use client';

import React from 'react';
import {
  TicketArticleDocument,
  CreateTicketArticleData,
  UpdateTicketArticleData,
} from '@/types/ticket-article';
import { CountryDocument } from '@/types/country';
import { ProvinceDocument } from '@/types/province';
import { AirlineDocument } from '@/types/airline';
import AdminTicketArticleFormTemplate from './AdminTicketArticleFormTemplate';

interface AdminTicketArticleEditTemplateProps {
  article: TicketArticleDocument;
  countries: CountryDocument[];
  provinces: ProvinceDocument[];
  airlines: AirlineDocument[];
  onSave: (data: UpdateTicketArticleData) => Promise<void>;
  onPreview?: () => void;
  loading?: boolean;
}

export default function AdminTicketArticleEditTemplate(
  props: AdminTicketArticleEditTemplateProps
) {
  const handleSave = async (data: CreateTicketArticleData) => {
    // Convert CreateTicketArticleData to UpdateTicketArticleData
    const updateData: UpdateTicketArticleData = {
      ...data,
    };
    await props.onSave(updateData);
  };
  return (
    <AdminTicketArticleFormTemplate
      article={props.article}
      countries={props.countries}
      provinces={props.provinces}
      airlines={props.airlines}
      onSave={handleSave}
      onPreview={props.onPreview}
      mode="edit"
    />
  );
}
