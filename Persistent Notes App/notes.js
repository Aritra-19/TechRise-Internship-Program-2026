// notes.js
// Defines the Note "blueprint" (Section 2: Object-Oriented JavaScript)
// Exported so main.js can import it (Section 6: ES Modules)

export class Note {
  constructor(title, content) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.content = content;
    this.createdAt = new Date().toISOString();
  }

  // A method every Note shares: a friendly, human-readable timestamp
  getFormattedDate() {
    const date = new Date(this.createdAt);
    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }
}
