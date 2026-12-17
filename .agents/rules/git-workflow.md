---
trigger: always_on
description: Permanent Git and deployment workflow rules for this portfolio repository.
---

# Git & Deployment Workflow Rules

Follow these rules for all tasks in this workspace:

- Selalu kerja langsung di branch `main`. Jangan membuat branch baru kecuali diminta oleh user.
- Sebelum commit, selalu jalankan `npm run build` dan pastikan tidak ada error TypeScript maupun ESLint.
- Commit boleh langsung dilakukan setelah build sukses, tetapi **SELALU minta konfirmasi user sebelum `git push`**, karena push ke `main` otomatis men-deploy ke production via CI/CD.
- Jangan pernah menggunakan `git push --force` atau `git reset --hard` tanpa izin eksplisit dari user.
