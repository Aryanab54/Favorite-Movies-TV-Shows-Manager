import prisma from '../utils/prisma.js';
import { entrySchema, updateEntrySchema, paginationSchema } from '../utils/validation.js';

export const getAllEntries = async (req, res, next) => {
  try {
    const { page, limit, search, type } = paginationSchema.parse(req.query);
    const skip = (page - 1) * limit;

    const where = {
      userId: req.user.id,
      ...(search && {
        OR: [
          { title: { contains: search } },
          { director: { contains: search } }
        ]
      }),
      ...(type && { type })
    };

    const [entries, total] = await Promise.all([
      prisma.entry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.entry.count({ where })
    ]);

    res.json({
      entries,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: skip + limit < total
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getEntryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const entry = await prisma.entry.findFirst({
      where: { 
        id: parseInt(id),
        userId: req.user.id
      }
    });

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json(entry);
  } catch (error) {
    next(error);
  }
};

export const createEntry = async (req, res, next) => {
  try {
    const validatedData = entrySchema.parse(req.body);
    const entry = await prisma.entry.create({
      data: {
        ...validatedData,
        userId: req.user.id,
        poster: req.file ? `/uploads/${req.file.filename}` : null
      }
    });

    res.status(201).json(entry);
  } catch (error) {
    next(error);
  }
};

export const updateEntry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = updateEntrySchema.parse(req.body);

    const entry = await prisma.entry.update({
      where: { 
        id: parseInt(id),
        userId: req.user.id
      },
      data: {
        ...validatedData,
        ...(req.file && { poster: `/uploads/${req.file.filename}` })
      }
    });

    res.json(entry);
  } catch (error) {
    next(error);
  }
};

export const deleteEntry = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.entry.delete({
      where: { 
        id: parseInt(id),
        userId: req.user.id
      }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};