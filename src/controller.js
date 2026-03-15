import { nanoid } from "nanoid";
import notes from "../src/notes.js";

export const createNote = (req, res, next) => {
    const { title = 'untilted', tags, body} = req.body;
    const id = nanoid(16);
    const createdAt = new Date().toISOString();
    const updateAt = createdAt;
    const newNote = {title, tags, body, id, createdAt, updateAt};
    notes.push(newNote);

    const isSucces = notes.filter((note) => note.id === id).length > 0;

    if (isSucces) {
        return  res.status(201).json({
            status : 'succes',
            message : 'data berhasil ditambahkan',
            data : { noteId : id }
        });
    }

    return res.status(500).json({
        status : 'fail',
        message : 'data gagal ditambahkan'
    });
}

export const getNotes = (req, res, next) => {
    return res.json({
        status : 'succes',
        data : {notes}
    });
}

export const getNoteById = (req, res, next) => {
    const { id } = req.params;
    const note = notes.find((n) => n.id === id);

    if (note) {
        return res.json({
            status: 'succes',
            data : { note }
        });
    }

    return res.json({
        status: 'failed',
        message : "Catatan tidak ditemukan"
    });
}

export const editNoteById = (req, res, next) => {
    const { id } = req.params;
    const { title, tags, body } = req.body;
    const updateAt = new Date().toISOString();
    const index = notes.findIndex((n) => n.id === id);

    if (index !== -1) {
        notes[index] = {...notes[index], title, tags, body, updateAt};
        return res.json({
            status : 'success',
            message : "Catatan berhasil diperbarui"
        });
    }

    return res.status(404).json({
        status : 'fail',
        message : "Gagal memperbarui catatan. Id tidak ditemukan"
    });
}

export const deleteNoteById = (req, res, next) => {
    const { id } = req.params;
    const index = notes.findIndex((n) => n.id === id);

    if (index !== -1) {
        notes.splice(index, 1);
        return res.json({
            status : 'success',
            message : "Catatan berhasil dihapus"
        });
    }

     return res.status(404).json({
            status : 'fail',
            message : "Catatan gagal dihapus. Id tidak ditemukan"
        });
}