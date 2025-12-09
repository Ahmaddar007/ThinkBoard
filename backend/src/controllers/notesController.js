import Note from "../model/notesModel.js";

export async function getAllNotes (req, res) {
 try {
  const notes = await Note.find().sort({createdAt: -1});
  res.status(200).json(notes);
 } catch (error) {
  console.log("Error in getAllNotes",error);
  res.status(500).json({ message: 'Internal Server Error'});
 }
}
export async function getNotesById(req ,res){
  try {
    const note = await Note.findById(req.params.id);
    if(!note){
      res.status(404).json({message: "Not found the notes"});
    }
    res.status(200).json(note);
  } catch (error) {
    console.log("Error in getNotesById",error);
  res.status(500).json({ message: 'Internal Server Error'});
  }
}
export async function createNote (req, res) {
  try {
    const {title, content} = req.body;
    const note = new Note({ title, content });
    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.log("Error in createNote",error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

export async function updateNote (req, res) {
  try {
    const {title,content} = req.body;
    const updateNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true});
    if(!updateNote){
      
      res.status(404).json({message:"Note not Found"})
    }
    res.status(200).json({message:"Notes Updated Successfully!"})
  } catch (error) {
     console.log("Error in UpdatingNotes",error);
    res.status(500).json({ message: 'Internal Server Error' });
  }

}

export async function deleteNote (req, res) {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id);
    if(!deleteNote){
      res.status(400).json({message: "Notes not found"})
    }
    res.status(200).json({Message: "Notes Deleted Successfully"})
  } catch (error) {
    console.log("Error in DeletingNotes",error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}