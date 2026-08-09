import { cn } from '@/lib/utils';
import {
  Dispatch,
  FunctionComponent,
  ReactNode,
  SetStateAction,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useClickAway } from '@uidotdev/usehooks';

type Positions =
  | 'bottom-center'
  | 'bottom-end'
  | 'bottom-start'
  | 'bottom-right'
  | 'bottom-left'
  | 'bottom-window-centered';

interface ToyotaDropdownProps {
  gap?: number;
  relative?: boolean;
  className?: string;
  dropdown: ReactNode;
  position?: Positions;
  externalState?: boolean;
  triggerOnHover?: boolean;
  triggerOnClick?: boolean;
  closeOnOutsideClick?: boolean;
  closeOnWindowScroll?: boolean;
  trigger: ReactNode | ((state: boolean) => ReactNode);
  setExternalState?: Dispatch<SetStateAction<boolean>>;
}

const ToyotaDropdown: FunctionComponent<ToyotaDropdownProps> = ({
  trigger,
  dropdown,
  gap = 10,
  relative,
  className,
  triggerOnClick,
  triggerOnHover,
  externalState,
  setExternalState,
  closeOnOutsideClick = true,
  closeOnWindowScroll = false,
  position = 'bottom-center',
}) => {
  const localState = useState(false);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const [dropdownHeight, setDropdownHeight] = useState(0);
  const [disableTransition, setDisableTransition] = useState(false);

  const [isOpened, setIsOpened] = setExternalState
    ? [externalState, setExternalState]
    : localState;

  const onTriggerClick = () => {
    if (triggerOnClick) setIsOpened(state => !state);
  };

  const onMouseEnter = () => {
    if (triggerOnHover) setIsOpened(true);
  };

  const onMouseLeaver = () => {
    if (triggerOnHover) setIsOpened(false);
  };

  const clickAwayRef = useClickAway<HTMLDivElement>(() => {
    if (triggerOnClick && closeOnOutsideClick) setIsOpened(false);
  });

  useLayoutEffect(() => {
    if (!relative) return;
    const node = dropdownContainerRef.current;
    if (!node) return;

    setDropdownHeight(isOpened ? node.offsetHeight : 0);
    setDisableTransition(false);
  }, [isOpened, relative]);

  useLayoutEffect(() => {
    if (!relative) return;
    const node = dropdownContainerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      if (!isOpened) return;
      setDisableTransition(true);
      setDropdownHeight(node.offsetHeight);
      requestAnimationFrame(() => setDisableTransition(false));
    });

    observer.observe(node);

    return () => observer.disconnect();
  }, [isOpened, relative]);

  useEffect(() => {
    if (!closeOnWindowScroll) return;

    const handleWindowScroll = () => setIsOpened(false);

    window.addEventListener('scroll', handleWindowScroll, true);

    return () => {
      window.removeEventListener('scroll', handleWindowScroll, true);
    };
  }, [closeOnWindowScroll, setIsOpened]);

  return (
    <div
      ref={clickAwayRef}
      data-active={isOpened}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeaver}
      className={cn(
        'flex items-start',
        {
          'size-fit': !relative,
          'w-full': relative,
          'flex-col': relative,
          'justify-end': position === 'bottom-end',
          'justify-start': position === 'bottom-start',
          'justify-center': position === 'bottom-center',
          'justify-start rtl:justify-end': position === 'bottom-left',
          'justify-end rtl:justify-start': position === 'bottom-right',
        },
        className
      )}
    >
      <div
        onClick={onTriggerClick}
        className="flex size-fit items-center justify-center"
      >
        {typeof trigger === 'function' ? trigger(!!isOpened) : trigger}
      </div>
      <div
        inert={!isOpened}
        aria-hidden={!isOpened}
        tabIndex={isOpened ? undefined : -1}
        style={{ paddingTop: `${gap}px` }}
        className={cn('absolute top-full', {
          'pointer-events-none': !isOpened,
          'left-0 flex w-full justify-center':
            position === 'bottom-window-centered',
          'relative! w-full pt-0!': relative,
        })}
      >
        <div
          style={{
            height: relative ? `${dropdownHeight}px` : '',
          }}
          className={cn('dropdown-container overflow-hidden', {
            'transition-all duration-500 ease-in-out':
              relative && !disableTransition,
          })}
        >
          <div
            ref={dropdownContainerRef}
            className={cn('transition-all duration-500 ease-in-out', {
              'pointer-events-none -translate-y-full opacity-0':
                !isOpened && !relative,
            })}
          >
            {dropdown}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyotaDropdown;
