# CHANGELOG

## 0.0.12

### Added

- **Modal context:** Drive open state from native `<dialog>` `close`/`cancel`; `close()` resolves on the native close event; add `open()` and `onOpenChange`.
- **Dismissal options:** Add `escapeDismisses` and `clickOutsideDismisses`; keep `sticky` as one-request Escape suppression; treat outside clicks by the dialog's bounding box.

### Removed

- **Modal context:** Delete the modal stack service and provider (`ModalsProvider`, `useModals`, `createModalsService`) and the modal `index`/`isActive` fields.
