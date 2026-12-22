---
"@tonic-ui/react": major
---

breaking: compose Alert and Toast from explicit children

Use status for the message status and use banner, surface, or subtle for Alert variant. Replace implicit icon, message and close controls with the named Icon, Title, Description, Content and CloseButton components. ToastManager behavior is unchanged. See the v2-to-v3 migration guide for the removed props and component names.
