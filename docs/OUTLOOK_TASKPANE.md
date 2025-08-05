# Outlook Taskpane - E-Mail Assistent

Eine intelligente Outlook Taskpane-Anwendung für das Verfassen und Beantworten von E-Mails mit KI-Unterstützung.

## 🎯 Funktionen

### 📧 E-Mail Beantworten
- **Intelligente Antwortgenerierung** basierend auf dem ursprünglichen E-Mail-Inhalt
- **Kontextanalyse** der empfangenen Nachricht
- **Mehrsprachige Unterstützung** für internationale Kommunikation
- **Tonalitätsanpassung** (formell/informell)

### ✍️ E-Mail Verfassen
- **KI-gestützte E-Mail-Erstellung** mit Vorlagen
- **Automatische Vervollständigung** von Sätzen
- **Grammatik- und Rechtschreibprüfung**
- **Tone-of-Voice Anpassung**

### 🛠️ Zusätzliche Features
- **Dokumentenanalyse** für bessere Kontextverständnis
- **Übersetzungsfunktionen** für mehrsprachige Kommunikation
- **Magic Wand** für kreative E-Mail-Vorschläge
- **Speichern und Bearbeiten** von Entwürfen

## 🚀 Installation

### 1. Entwicklungsumgebung starten
```bash
npm run dev
```

### 2. Outlook Add-in installieren
1. Öffnen Sie Outlook
2. Gehen Sie zu **Datei** → **Add-ins verwalten**
3. Klicken Sie auf **"Aus Datei hinzufügen"**
4. Wählen Sie die `manifest.xml` Datei aus dem Projektordner

### 3. Taskpane verwenden
- **Beim Lesen einer E-Mail**: Klicken Sie auf den "E-Mail Assistent" Button
- **Beim Verfassen einer E-Mail**: Klicken Sie auf den "E-Mail Assistent" Button

## 📱 Benutzeroberfläche

### Header-Bereich
- **Logo**: Gradient "M" Logo (blau-grün)
- **Status-Icons**: 
  - WLAN-Status (orange bei Offline)
  - Navigation (Pfeil)
  - Einstellungen (Zahnrad)

### E-Mail-Vorschau (Antwort-Modus)
- **Betreff**: Zeigt den ursprünglichen E-Mail-Betreff
- **Absender**: Name und E-Mail-Adresse des Absenders
- **Zusammenfassung**: Klickbarer Link zur E-Mail-Zusammenfassung

### Verarbeitungsbereich
- **Ladeanimation**: Spinner während der KI-Verarbeitung
- **Fortschrittsbalken**: Visueller Fortschritt der Generierung
- **Statusmeldungen**: 
  - "Optimale Lösung wird erstellt..."
  - "Kontext wird berücksichtigt"

### Aktions-Buttons
1. **💬 Nachrichten**: E-Mail-Generierung starten
2. **📄 Dokument**: Dokumentenanalyse
3. **🌐 Sprachen**: Übersetzungsfunktionen
4. **✨ Magic Wand**: Kreative Vorschläge

### E-Mail-Aktionen
- **📤 Senden**: E-Mail versenden
- **💾 Speichern**: Entwurf speichern
- **✏️ Bearbeiten**: E-Mail bearbeiten
- **🗑️ Löschen**: Entwurf löschen

## 🔧 Konfiguration

### Manifest-Datei anpassen
Bearbeiten Sie `apps/web/manifest.xml`:

```xml
<!-- Grundlegende Einstellungen -->
<DisplayName DefaultValue="E-Mail Assistent" />
<Description DefaultValue="Ein intelligenter Assistent für das Verfassen und Beantworten von E-Mails" />
<DefaultLocale>de-DE</DefaultLocale>

<!-- URLs anpassen -->
<bt:Url id="messageComposeTaskPaneUrl" DefaultValue="https://localhost:3000/" />
<bt:Url id="messageReadTaskPaneUrl" DefaultValue="https://localhost:3000/" />
```

### Entwicklungsserver
```bash
# HTTPS für Outlook Add-ins erforderlich
npm run dev -- --https
```

## 🎨 Design-System

### Farben
- **Primär**: Blau (#3B82F6)
- **Sekundär**: Lila (#8B5CF6)
- **Hintergrund**: Grau (#F9FAFB)
- **Text**: Dunkelgrau (#111827)

### Komponenten
- **Cards**: Weiße Karten mit subtilen Schatten
- **Buttons**: Abgerundete Buttons mit Hover-Effekten
- **Icons**: Lucide React Icons
- **Progress**: Animierte Fortschrittsbalken

### Responsive Design
- **Mobile**: Optimiert für kleine Bildschirme
- **Desktop**: Vollständige Funktionalität
- **Tablet**: Touch-freundliche Bedienung

## 🔌 API-Integration

### Outlook JavaScript API
```javascript
// E-Mail-Inhalt lesen
Office.context.mailbox.item.body.getAsync((result) => {
  const emailContent = result.value;
  // KI-Verarbeitung starten
});

// E-Mail-Inhalt setzen
Office.context.mailbox.item.body.setAsync(newContent);
```

### KI-Service Integration
```javascript
// Beispiel für KI-API-Aufruf
const generateReply = async (originalEmail) => {
  const response = await fetch('/api/generate-reply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: originalEmail })
  });
  return response.json();
};
```

## 🧪 Testing

### Demo-Modi
Besuchen Sie `/demo` für eine Vorschau beider Modi:

1. **Antwort-Modus**: Zeigt E-Mail-Vorschau und Antwortgenerierung
2. **Verfassen-Modus**: Zeigt E-Mail-Erstellung ohne Kontext

### Test-Szenarien
```bash
# Linting
npm run lint

# TypeScript-Prüfung
npm run typecheck

# Build-Test
npm run build
```

## 🚀 Deployment

### Produktions-Build
```bash
npm run build
```

### Manifest anpassen
```xml
<!-- Produktions-URLs -->
<bt:Url id="messageComposeTaskPaneUrl" DefaultValue="https://yourdomain.com/" />
<bt:Url id="messageReadTaskPaneUrl" DefaultValue="https://yourdomain.com/" />
```

### Office Store (Optional)
1. **Zertifikat erstellen**: Code-Signing-Zertifikat
2. **Manifest validieren**: Office Add-in Validator
3. **Store-Einreichung**: Microsoft Office Store

## 🔒 Sicherheit

### HTTPS erforderlich
- Outlook Add-ins benötigen HTTPS
- Lokale Entwicklung mit `--https` Flag
- Produktions-SSL-Zertifikat erforderlich

### Berechtigungen
```xml
<!-- Minimale Berechtigungen -->
<Permissions>ReadWriteMailbox</Permissions>
```

## 📞 Support

### Häufige Probleme
1. **HTTPS-Fehler**: Stellen Sie sicher, dass HTTPS aktiviert ist
2. **Manifest-Fehler**: Validieren Sie die XML-Struktur
3. **CORS-Probleme**: Konfigurieren Sie CORS-Header

### Debugging
```javascript
// Console-Logging aktivieren
Office.context.document.settings.set('debug', true);
```

---

**Entwickelt mit ❤️ für Outlook und moderne E-Mail-Kommunikation** 