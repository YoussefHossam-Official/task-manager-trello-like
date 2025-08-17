import { Board } from '../models/Board.js';

export const createBoard = async (req, res, next) => {
  try {
    const board = await Board.create({ title: req.body.title, lists: req.body.lists || [], members: req.body.members || [] });
    res.status(201).json(board);
  } catch (e) { next(e); }
};

export const getBoards = async (req, res, next) => {
  try {
    const boards = await Board.find().sort({ createdAt: -1 });
    res.json(boards);
  } catch (e) { next(e); }
};

export const getBoard = async (req, res, next) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) return res.status(404).json({ message: 'Board not found' });
    res.json(board);
  } catch (e) { next(e); }
};

export const updateBoard = async (req, res, next) => {
  try {
    const board = await Board.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!board) return res.status(404).json({ message: 'Board not found' });
    res.json(board);
  } catch (e) { next(e); }
};

export const deleteBoard = async (req, res, next) => {
  try {
    const board = await Board.findByIdAndDelete(req.params.id);
    if (!board) return res.status(404).json({ message: 'Board not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
