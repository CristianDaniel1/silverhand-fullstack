import { http } from '@/shared/lib/http';
import { parseResponse } from '@/shared/lib/parse-response';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { Page } from '@/shared/interfaces/page.interface';
import type { User } from '@/shared/interfaces/user.interface';
import {
  InstrumentPageSchema,
  InstrumentSchema,
} from '@/shared/schemas/instrument.response.schema';
import { pageSchema } from '@/shared/schemas/page.response.schema';
import { UserSchema } from '@/shared/schemas/user.response.schema';
import { ADMIN_PAGE_SIZE } from '../constants/admin.constants';
import type { AdminInstrumentFilters } from '../interfaces/admin-instrument-filters.interface';
import type { AdminSummary } from '../interfaces/admin-summary.interface';
import type { ChangeRoleParams } from '../interfaces/change-role-params.interface';
import type { InstrumentBody } from '../interfaces/instrument-body.interface';
import type {
  InstrumentImageRemoval,
  InstrumentImageUpload,
  UpdateInstrumentParams,
} from '../interfaces/instrument-mutation-params.interface';
import type { UserFilters } from '../interfaces/user-filters.interface';
import { AdminSummarySchema } from '../schemas/admin-summary.response.schema';

const UserPageSchema = pageSchema(UserSchema);

export const fetchAdminSummary = async (signal?: AbortSignal): Promise<AdminSummary> => {
  const response = await http.get<unknown>('admin/summary', { signal });
  return parseResponse(AdminSummarySchema, response.data);
};

/** Instruments for the admin table, archived ones included when asked for. */
export const fetchAdminInstruments = async (
  filters: AdminInstrumentFilters,
  signal?: AbortSignal,
): Promise<Page<Instrument>> => {
  const response = await http.get<unknown>('instruments', {
    params: { ...filters, sort: 'name', limit: ADMIN_PAGE_SIZE },
    signal,
  });
  return parseResponse(InstrumentPageSchema, response.data);
};

/** An instrument by id, even if archived (admins only see those). */
export const fetchAdminInstrument = async (
  id: number,
  signal?: AbortSignal,
): Promise<Instrument> => {
  const response = await http.get<unknown>(`instruments/${id}`, { signal });
  return parseResponse(InstrumentSchema, response.data);
};

export const createInstrument = async (instrument: InstrumentBody): Promise<Instrument> => {
  const response = await http.post<unknown>('instruments', instrument);
  return parseResponse(InstrumentSchema, response.data);
};

export const updateInstrument = async ({
  id,
  instrument,
}: UpdateInstrumentParams): Promise<Instrument> => {
  const response = await http.put<unknown>(`instruments/${id}`, instrument);
  return parseResponse(InstrumentSchema, response.data);
};

/** Takes an instrument out of the store; past orders keep showing it. */
export const archiveInstrument = async (id: number): Promise<Instrument> => {
  const response = await http.delete<unknown>(`instruments/${id}`);
  return parseResponse(InstrumentSchema, response.data);
};

export const restoreInstrument = async (id: number): Promise<Instrument> => {
  const response = await http.post<unknown>(`instruments/${id}/restore`);
  return parseResponse(InstrumentSchema, response.data);
};

/** Adds a photo to the end of the gallery (multipart, PNG, JPEG or WEBP up to 2 MB). */
export const uploadInstrumentImage = async ({
  instrumentId,
  image,
}: InstrumentImageUpload): Promise<Instrument> => {
  const formData = new FormData();
  formData.append('image', image);

  const response = await http.post<unknown>(`instruments/${instrumentId}/images`, formData);
  return parseResponse(InstrumentSchema, response.data);
};

export const removeInstrumentImage = async ({
  instrumentId,
  imageId,
}: InstrumentImageRemoval): Promise<Instrument> => {
  const response = await http.delete<unknown>(`instruments/${instrumentId}/images/${imageId}`);
  return parseResponse(InstrumentSchema, response.data);
};

export const fetchUsers = async (
  filters: UserFilters,
  signal?: AbortSignal,
): Promise<Page<User>> => {
  const response = await http.get<unknown>('users', {
    params: { ...filters, limit: ADMIN_PAGE_SIZE },
    signal,
  });
  return parseResponse(UserPageSchema, response.data);
};

/** Promotes a customer to admin or the other way around (never one's own role). */
export const changeUserRole = async ({ userId, role }: ChangeRoleParams): Promise<User> => {
  const response = await http.patch<unknown>(`users/${userId}/role`, { role });
  return parseResponse(UserSchema, response.data);
};
