export default function importScriptFile(path: string, isCss?: boolean) {
  if (typeof document === 'undefined') return;

  if (!document.getElementById(path)) {
    let scriptTarget: HTMLScriptElement | HTMLLinkElement;

    if (isCss) {
      scriptTarget = document.createElement('link');
      scriptTarget.rel = 'stylesheet';
      scriptTarget.href = path;
    } else {
      scriptTarget = document.createElement('script');
      scriptTarget.type = 'module';
      scriptTarget.src = path;
      scriptTarget.async = true;
    }

    scriptTarget.id = path;
    document.head.appendChild(scriptTarget);
  }
}
