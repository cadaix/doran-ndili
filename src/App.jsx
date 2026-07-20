import { useState, useMemo, useEffect } from 'react';
import './index.css';

// Dora'nın kelimeleri
const initialWords = [
  { id: 1, doraWord: "Alif", translation: "Elif" },
  { id: 2, doraWord: "Phe", translation: "Be" },
  { id: 3, doraWord: "The", translation: "Te" },
  { id: 4, doraWord: "Sehe", translation: "Se" },
  { id: 5, doraWord: "Jim", translation: "Cim" },
  { id: 6, doraWord: "Haeh", translation: "Ha" },
  { id: 7, doraWord: "Hııh", translation: "Hı" },
  { id: 8, doraWord: "Dheal", translation: "Dal" },
  { id: 9, doraWord: "Weil", translation: "Zel" },
  { id: 10, doraWord: "Raei", translation: "Ra" },
  { id: 11, doraWord: "Jeyou", translation: "Zey" },
  { id: 12, doraWord: "Sean", translation: "Sin" },
  { id: 13, doraWord: "Şeiun", translation: "Şın" },
  { id: 14, doraWord: "Sadik", translation: "Sad" },
  { id: 15, doraWord: "Dasik", translation: "Dad" },
  { id: 16, doraWord: "Tiu", translation: "Tı" },
  { id: 17, doraWord: "Ziu", translation: "Zı" },
  { id: 18, doraWord: "Eanhy", translation: "Ayn" },
  { id: 19, doraWord: "Ğeaynh", translation: "Ğayn" },
  { id: 20, doraWord: "Fie", translation: "Fe" },
  { id: 21, doraWord: "Keafale", translation: "Kaf" },
  { id: 22, doraWord: "Kefiliuo", translation: "Kef" },
  { id: 23, doraWord: "Leaem", translation: "Lam" },
  { id: 24, doraWord: "Mium", translation: "Mim" },
  { id: 25, doraWord: "Nuin", translation: "Nun" },
  { id: 26, doraWord: "weaw", translation: "Vav" },
  { id: 27, doraWord: "Hea", translation: "He" },
  { id: 28, doraWord: "Yaeh", translation: "Ye" },
  { id: 29, doraWord: "Vao", translation: "Selam" },
  { id: 30, doraWord: "Gvass", translation: "Merhaba" },
  { id: 31, doraWord: "Lio", translation: "Ben" },
  { id: 32, doraWord: "Rio", translation: "Sen" },
  { id: 33, doraWord: "peax", translation: "Siz" },
  { id: 34, doraWord: "reax", translation: "Biz" },
  { id: 35, doraWord: "mazhen", translation: "Yapmak" },
  { id: 36, doraWord: "mazheh", translation: "Yapıyorum" },
  { id: 37, doraWord: "mazhew", translation: "Yapıyor" },
  { id: 38, doraWord: "zea", translation: "Görmek" },
  { id: 39, doraWord: "zee", translation: "Görüyorum" },
  { id: 40, doraWord: "zie", translation: "Görüyor" },
  { id: 41, doraWord: "Eaf", translation: "Beslenmek" },
  { id: 42, doraWord: "eash", translation: "Besleniyor" },
  { id: 43, doraWord: "ewas", translation: "Beslendi" },
  { id: 44, doraWord: "powqes", translation: "Peygamber" },
  { id: 45, doraWord: "Âllah", translation: "Allah" },
  { id: 46, doraWord: "leikunth", translation: "Elçi" },
  { id: 47, doraWord: "raesigh", translation: "Vahiy" },
  { id: 48, doraWord: "Malakh-bin halu", translation: "Melek" },
  { id: 49, doraWord: "Velyakif", translation: "Dua" },
  { id: 50, doraWord: "veaskil", translation: "İsim" },
  { id: 51, doraWord: "merasuin veaskil", translation: "Soyad" },
  { id: 52, doraWord: "meirachg", translation: "Soy" },
  { id: 53, doraWord: "vewkuli", translation: "Namaz" },
  { id: 54, doraWord: "nerasu", translation: "İbadet" },
  { id: 55, doraWord: "nelakuin vermu iun .", translation: "Hacca gitmek" },
  { id: 56, doraWord: "saffetullaf", translation: "İyi" },
  { id: 57, doraWord: "beddullah", translation: "Kötü" },
  { id: 58, doraWord: "Enbiya-nuin wafkeliu.", translation: "İnsan" },
  { id: 59, doraWord: "Heqyuwan", translation: "Hayvan" },
  { id: 60, doraWord: "Cennnetulahi", translation: "Cennet" },
  { id: 61, doraWord: "Azabullah", translation: "Cehennem" },
  { id: 62, doraWord: "ül-shayteanü", translation: "Şeytan" },
  { id: 63, doraWord: "Ayatüil kitebiu", translation: "Ayet" },
  { id: 64, doraWord: "Sureui kiteabiu", translation: "Sure" },
  { id: 65, doraWord: "cuilahi kiteabiu", translation: "Cüz" },
  { id: 66, doraWord: "Quraniu Qaerium.", translation: "Kuran'ı Kerim" },
  { id: 67, doraWord: "Tewearatiu", translation: "Tevrat" },
  { id: 68, doraWord: "Zhephurui", translation: "Zebur" },
  { id: 69, doraWord: "Eanciulin", translation: "İncil" }
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [words, setWords] = useState(() => {
    const saved = localStorage.getItem("doraWords");
    if (saved) {
      return JSON.parse(saved);
    }
    return initialWords;
  });

  const [newDoraWord, setNewDoraWord] = useState("");
  const [newTranslation, setNewTranslation] = useState("");
  const [newExample, setNewExample] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  
  const [isAdmin, setIsAdmin] = useState(false);

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
      setIsAdding(false);
      setEditingId(null);
    } else {
      const password = window.prompt("Admin şifresini giriniz:");
      if (password === "dora123") {
        setIsAdmin(true);
      } else if (password !== null) {
        alert("Hatalı şifre!");
      }
    }
  };

  const [editingId, setEditingId] = useState(null);
  const [editDoraWord, setEditDoraWord] = useState("");
  const [editTranslation, setEditTranslation] = useState("");
  const [editExample, setEditExample] = useState("");

  useEffect(() => {
    localStorage.setItem("doraWords", JSON.stringify(words));
  }, [words]);

  const handleAddWord = (e) => {
    e.preventDefault();
    if (!newDoraWord.trim() || !newTranslation.trim()) return;

    const newId = words.length > 0 ? Math.max(...words.map(w => w.id)) + 1 : 1;
    const newWord = {
      id: newId,
      doraWord: newDoraWord.trim(),
      translation: newTranslation.trim(),
      example: newExample.trim()
    };

    setWords([newWord, ...words]);
    setNewDoraWord("");
    setNewTranslation("");
    setNewExample("");
    setIsAdding(false);
  };

  const handleDeleteWord = (id) => {
    setWords(words.filter(w => w.id !== id));
  };

  const startEditing = (word) => {
    setEditingId(word.id);
    setEditDoraWord(word.doraWord);
    setEditTranslation(word.translation);
    setEditExample(word.example || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = (id) => {
    if (!editDoraWord.trim() || !editTranslation.trim()) return;
    setWords(words.map(w => w.id === id ? {
      ...w,
      doraWord: editDoraWord.trim(),
      translation: editTranslation.trim(),
      example: editExample.trim()
    } : w));
    setEditingId(null);
  };

  const filteredWords = useMemo(() => {
    const result = words.filter(word => 
      word.doraWord.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.translation.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    // Alfabetik sıralama
    result.sort((a, b) => a.doraWord.localeCompare(b.doraWord, 'tr'));
    
    return result;
  }, [searchTerm, words]);

  return (
    <div className="app-container">
      <header className="header">
        <div className="admin-toggle-container">
          <button className="btn-admin-toggle" onClick={handleAdminToggle}>
            {isAdmin ? "Çıkış Yap" : "Admin Girişi"}
          </button>
        </div>
        <h1>Dora'nın Dili</h1>
        <p>Dora BAYAR'ın kendi dünyasından kelimeler</p>
        <div className="word-counter">
          Toplam Kelime: <span>{words.length}</span>
        </div>
      </header>

      <div className="search-container">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Kelime veya çeviri ara..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <main>
        {isAdmin && (
          <div className="actions-container">
            <button className="btn-primary" onClick={() => setIsAdding(!isAdding)}>
              {isAdding ? "İptal" : "+ Yeni Kelime Ekle"}
            </button>
          </div>
        )}

        {isAdmin && isAdding && (
          <form className="add-word-form" onSubmit={handleAddWord}>
            <h3>Sözlüğe Kelime Ekle</h3>
            <div className="form-group">
              <label>Dora'nın Kelimesi</label>
              <input required type="text" value={newDoraWord} onChange={e => setNewDoraWord(e.target.value)} placeholder="Örn: Alif" />
            </div>
            <div className="form-group">
              <label>Türkçe Anlamı</label>
              <input required type="text" value={newTranslation} onChange={e => setNewTranslation(e.target.value)} placeholder="Örn: Elif" />
            </div>
            <div className="form-group">
              <label>Örnek Cümle (İsteğe bağlı)</label>
              <input type="text" value={newExample} onChange={e => setNewExample(e.target.value)} placeholder="Kelimeyle ilgili örnek..." />
            </div>
            <button type="submit" className="btn-submit">Kelimeyi Ekle</button>
          </form>
        )}
        <div className="dictionary-grid">
          {filteredWords.length > 0 ? (
            filteredWords.map((word) => (
              <div key={word.id} className="word-card">
                {editingId === word.id ? (
                  <div className="edit-form">
                    <input type="text" value={editDoraWord} onChange={e => setEditDoraWord(e.target.value)} placeholder="Dora'nın Kelimesi" className="edit-input" />
                    <input type="text" value={editTranslation} onChange={e => setEditTranslation(e.target.value)} placeholder="Anlamı" className="edit-input" />
                    <input type="text" value={editExample} onChange={e => setEditExample(e.target.value)} placeholder="Örnek (isteğe bağlı)" className="edit-input" />
                    <div className="edit-actions">
                      <button onClick={() => saveEdit(word.id)} className="btn-save">Kaydet</button>
                      <button onClick={cancelEdit} className="btn-cancel">İptal</button>
                    </div>
                  </div>
                ) : (
                  <>
                    {isAdmin && (
                      <div className="card-actions">
                        <button onClick={() => startEditing(word)} className="btn-icon" title="Düzenle">✏️</button>
                        <button onClick={() => handleDeleteWord(word.id)} className="btn-icon" title="Sil">🗑️</button>
                      </div>
                    )}
                    <h2 className="word-dora">{word.doraWord}</h2>
                    <div className="word-translation">{word.translation}</div>
                    {word.example && <p className="word-example">"{word.example}"</p>}
                  </>
                )}
              </div>
            ))
          ) : (
            <div className="empty-state">
              <h3>Kelime bulunamadı</h3>
              <p>"{searchTerm}" araması için sonuç yok.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
