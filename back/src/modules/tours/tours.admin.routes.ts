import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { tourImagesUpload } from '../../middlewares/upload.js';
import * as cancellations from '../cancellations/cancellations.controller.js';
import { emergencyBody, idParams as emergencyParams } from '../cancellations/cancellations.schema.js';
import * as c from './tours.admin.controller.js';
import { adminToursQuery, createDateBody, createTourBody, dateParams, featuredBody, idParams, removeImageBody, updateDateBody, updateTourBody } from './tours.admin.schema.js';

export const toursAdminRouter = Router();
export const featuredAdminRouter = Router();

/**
 * @openapi
 * /admin/tours:
 *   get:
 *     tags: [Admin Tours]
 *     summary: لیست مدیریت تورها (جستجو و فیلتر وضعیت)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: query, name: q, schema: { type: string } }
 *       - { in: query, name: status, schema: { type: string, enum: [active, draft, inactive, full] } }
 *       - { in: query, name: page, schema: { type: integer } }
 *       - { in: query, name: limit, schema: { type: integer } }
 *     responses: { 200: { description: لیست تورها } }
 *   post:
 *     tags: [Admin Tours]
 *     summary: افزودن تور جدید (کد تور خودکار؛ تاریخ رفت و برگشت اختیاری)
 *     security: [{ cookieAuth: [] }]
 *     responses: { 201: { description: تور ساخته شد } }
 */
toursAdminRouter.get('/', validate({ query: adminToursQuery }), c.list);
toursAdminRouter.post('/', validate({ body: createTourBody }), c.create);

/**
 * @openapi
 * /admin/tours/{id}:
 *   get:
 *     tags: [Admin Tours]
 *     summary: جزئیات تور برای ویرایش
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: جزئیات } }
 *   patch:
 *     tags: [Admin Tours]
 *     summary: ذخیره جزئیات تور
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: بروز شد } }
 *   delete:
 *     tags: [Admin Tours]
 *     summary: حذف نرم تور
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: حذف شد } }
 */
toursAdminRouter.get('/:id', validate({ params: idParams }), c.detail);
toursAdminRouter.patch('/:id', validate({ params: idParams, body: updateTourBody }), c.update);
toursAdminRouter.delete('/:id', validate({ params: idParams }), c.remove);

/**
 * @openapi
 * /admin/tours/{id}/images:
 *   post:
 *     tags: [Admin Tours]
 *     summary: آپلود تصاویر گالری (حداکثر ۶ تصویر، JPG/PNG، ۱۰ مگابایت، فیلد images)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { multipart/form-data: { schema: { type: object, properties: { images: { type: array, items: { type: string, format: binary } } } } } } }
 *     responses: { 201: { description: تصاویر ذخیره شد } }
 *   delete:
 *     tags: [Admin Tours]
 *     summary: حذف یک تصویر گالری با آدرس آن
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [url], properties: { url: { type: string } } } } } }
 *     responses: { 200: { description: حذف شد } }
 */
toursAdminRouter.post('/:id/images', validate({ params: idParams }), tourImagesUpload, c.uploadImages);
toursAdminRouter.delete('/:id/images', validate({ params: idParams, body: removeImageBody }), c.deleteImage);

/**
 * @openapi
 * /admin/tours/{id}/dates:
 *   post:
 *     tags: [Admin Tours]
 *     summary: افزودن تاریخ رفت و برگشت با ظرفیت
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [departureDate, returnDate, capacity], properties: { departureDate: { type: string, format: date-time }, returnDate: { type: string, format: date-time }, capacity: { type: integer } } } } } }
 *     responses: { 201: { description: تاریخ ساخته شد } }
 */
toursAdminRouter.post('/:id/dates', validate({ params: idParams, body: createDateBody }), c.addDate);

/**
 * @openapi
 * /admin/tours/{id}/dates/{dateId}:
 *   patch:
 *     tags: [Admin Tours]
 *     summary: ویرایش تاریخ یا ظرفیت
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *       - { in: path, name: dateId, required: true, schema: { type: string } }
 *     responses: { 200: { description: بروز شد } }
 *   delete:
 *     tags: [Admin Tours]
 *     summary: حذف تاریخ بدون رزرو فعال
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *       - { in: path, name: dateId, required: true, schema: { type: string } }
 *     responses: { 200: { description: حذف شد } }
 */
toursAdminRouter.patch('/:id/dates/:dateId', validate({ params: dateParams, body: updateDateBody }), c.updateDate);
toursAdminRouter.delete('/:id/dates/:dateId', validate({ params: dateParams }), c.removeDate);

/**
 * @openapi
 * /admin/tours/{id}/emergency-cancel:
 *   post:
 *     tags: [Admin Tours]
 *     summary: کنسلی اضطراری تور (لغو همه رزروها بدون جریمه و ارسال پیامک)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [reason], properties: { reason: { type: string }, tourDateId: { type: string } } } } } }
 *     responses: { 200: { description: لغو شد } }
 */
toursAdminRouter.post('/:id/emergency-cancel', validate({ params: emergencyParams, body: emergencyBody }), cancellations.emergency);

/**
 * @openapi
 * /admin/featured-tours:
 *   patch:
 *     tags: [Admin Tours]
 *     summary: انتخاب و ترتیب کارت های تور پیشنهادی صفحه اصلی
 *     security: [{ cookieAuth: [] }]
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [tourIds], properties: { tourIds: { type: array, items: { type: string } } } } } } }
 *     responses: { 200: { description: بروز شد } }
 */
featuredAdminRouter.patch('/', validate({ body: featuredBody }), c.featured);
