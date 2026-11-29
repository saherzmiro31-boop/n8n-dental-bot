# משימת סיום קורס AI N8N - בסיס

פרויקט הגשה למשימת הסיום. מכיל שתי משימות (Workflows) וצ'אט מוטמע.

## מבנה הפרויקט

```
├── workflows/
│   ├── task1_chatbot_workflow.json      # משימה 1 - בוט צ'אט לעסק
│   └── task2_birthday_workflow.json     # משימה 2 - מחולל ברכות יום הולדת
├── chat/
│   ├── index.html                       # עמוד עם הצ'אט המוטמע
│   ├── style.css                        # עיצוב (החלק העליון של הצ'אט כתום)
│   └── script.js                        # הטמעת ה-widget של n8n
├── knowledge/
│   └── business_info.txt                # קובץ המידע שה-AI Agent קורא דרך HTTP Request
└── task2-test/
    └── test-form.html                   # טופס לבדיקת משימה 2
```

## משימה 1 - בוט צ'אט לעסק (פיצה מונקיז)

1. **Chat Trigger** - טריגר צ'אט ציבורי המחובר ל-AI Agent.
2. **AI Agent** מחובר למודל **Google Gemini** (`gemini-2.0-flash`).
3. **Simple Memory** - זוכר את **15** ההודעות האחרונות.
4. **HTTP Request Tool** - מושך את `knowledge/business_info.txt` מ-GitHub (raw).
5. **System Prompt** (בעברית) - עונה רק על שאלות הקשורות לעסק ומסרב לנושאים אחרים.
6. **הטמעה** - `chat/` מציג את הצ'אט באמצעות ה-widget הרשמי `@n8n/chat`, עם כותרת כתומה.

### הפעלה
1. ייבוא `workflows/task1_chatbot_workflow.json` ל-n8n, חיבור Credentials של Gemini.
2. העלאת `knowledge/business_info.txt` ל-GitHub, והחלפת הכתובת בצומת `business_info` ל:
   `https://raw.githubusercontent.com/<USER>/<REPO>/main/knowledge/business_info.txt`
3. הפעלת ה-Workflow (Active) והעתקת ה-Production URL של ה-Chat Trigger.
4. הדבקת ה-URL ב-`WEBHOOK_URL` בקובץ `chat/script.js`.
5. פתיחת `chat/index.html` (עדיף דרך GitHub Pages או שרת מקומי כי נעשה שימוש ב-ES module).

## משימה 2 - מחולל ברכות יום הולדת

**זרימה:** Webhook (POST) ← AI (Gemini) יוצר ברכה ← שמירה ב-Airtable ← שליחת מייל דרך Brevo ← החזרת תשובה (Respond to Webhook).

**5 פרטים שה-Webhook מקבל:**

| שדה | תיאור |
|---|---|
| `recipientName` | שם מקבל הברכה |
| `senderName` | שם מייצר הברכה |
| `recipientGender` | זכר / נקבה |
| `hobbies` | תיאור נושאים אהובים |
| `recipientEmail` | מייל מקבל הברכה |

**6 העמודות ב-Airtable (מלבד ה-ID):** Recipient Name, Sender Name, Recipient Gender, Hobbies, AI Greeting, Recipient Email.

### בדיקה ב-Postman
`POST https://<n8n>/webhook/birthday-greeting` עם Body מסוג JSON:

```json
{
  "recipientName": "נועה",
  "senderName": "דני",
  "recipientGender": "נקבה",
  "hobbies": "כדורגל, חתולים וציור",
  "recipientEmail": "noa@example.com"
}
```

ה-Response מכיל את הברכה שנשלחה במייל:

```json
{ "status": "sent", "message": "הברכה נוצרה ונשלחה למייל", "greeting": "..." }
```

אפשר גם לבדוק עם `task2-test/test-form.html`.

## הערות
- ה-Prompts נכתבו בעברית ושונו לנושא ייחודי (פיצה / ברכות), בהתאם להנחיות.
- יש להחליף Credentials/API Keys במקומות המסומנים `REPLACE_...` לפני הפעלה.
