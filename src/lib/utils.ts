import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { toast } from "sonner"

export const articleRouter = ["/article/chuzhong", "/article/hengyuan", "/article/laolai", "/article/ma", "/article/fuchong", "/article/jiangxue", "/article/heike", "/article/hairen", "/article/jiaofeng", "/article/ouji"];

const digitMap = ["&#9312;","&#9313;","&#9314;","&#9315;","&#9316;","&#9317;","&#9318;","&#9319;"];

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const copyLinkFun = async () => {
  const url = window.location.href;

  if (typeof navigator.clipboard?.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('复制链接成功');
      return;
    } catch (error) {
      console.warn('Clipboard API could not copy the link.', error);
    }
  }

  const previousFocus = document.activeElement;
  const textArea = document.createElement('textarea');
  textArea.value = url;
  textArea.readOnly = true;
  textArea.style.position = 'fixed';
  textArea.style.top = '0';
  textArea.style.left = '0';
  textArea.style.opacity = '0';

  let copied = false;
  try {
    document.body.appendChild(textArea);
    textArea.focus({ preventScroll: true });
    textArea.select();
    textArea.setSelectionRange(0, url.length);
    copied = document.execCommand('copy');
    if (!copied) {
      console.warn('The browser declined the fallback copy command.');
    }
  } catch (error) {
    console.warn('The fallback copy command failed.', error);
  } finally {
    textArea.remove();
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus({ preventScroll: true });
    }
  }

  if (copied) {
    toast.success('复制链接成功');
  } else {
    toast.error('复制链接失败');
  }
}

export function getDigitMap(index:number) {
  if(index < 0) return "";
  if(index > digitMap.length - 1) return "";

  return digitMap[index];
}


