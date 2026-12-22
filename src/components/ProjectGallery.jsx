import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { cn } from '../lib/utils';

/** Cada cuánto avanza sola la galería. Un valor más corto no deja leer la captura. */
const AUTOPLAY_MS = 5000;

/**
 * Galería de capturas dentro de la banda de una ficha destacada.
 *
 * Cada ficha muestra una captura grande y una fila de miniaturas que la cambian. Es la
 * única forma de enseñar dos o tres superficies del proyecto (la tienda y el panel, la CLI
 * y la web) sin que la tarjeta crezca en alto.
 *
 * Decisiones que no son obvias:
 * - Las miniaturas son `<button>` reales, no `div` con `onClick`: se llega con Tab, se
 *   activan con Enter y con Espacio, y `aria-pressed` dice cuál está activa. Un lector de
 *   pantalla escucha "Ver captura: panel de administración, botón, presionado".
 * - El cambio de captura es un **fade con deriva direccional**: la que sale se corre hacia su
 *   lado y la que entra llega desde el lado contrario, las dos con un asentamiento de escala
 *   (1.02 → 1). La dirección sale del orden de las capturas (`index < active`), así que no hace
 *   falta estado extra y el gesto siempre coincide con la miniatura que se eligió.
 * - Nada de esto corre con movimiento reducido: ahí el cambio es instantáneo, sin transform ni
 *   transición (el `motion-reduce:transition-none` de Tailwind cubre las clases, y el estilo en
 *   línea no se aplica cuando `reduceMotion` es verdadero).
 * - Las imágenes no se desmontan al cambiar: se apilan y se cruza la opacidad. Desmontar
 *   obligaría a recargar y a que la captura grande parpadee en blanco.
 * - Todas las imágenes van con `lazy`. Antes la primera de cada galería iba con `eager`, pero
 *   las tres fichas están a más de un viewport del inicio: el navegador se bajaba tres
 *   capturas (unos 90 KB) antes de que nadie hubiera hecho scroll. Ninguna banda es la imagen
 *   de carga inicial, así que ninguna tiene por qué adelantarse.
 * - La banda tiene **proporción**, no una altura fija. Con 300 px fijos sobre ~1200 de ancho la
 *   caja era 4:1 y una captura 16:9 entraba ampliada y recortada: se veía el zoom de un trozo,
 *   no la interfaz. Con `aspect-[16/9]` la captura entra casi entera y sólo se recorta el 17%
 *   inferior cuando el tope de altura la aprieta.
 * - Una captura **vertical** (un teléfono) no puede entrar con `object-cover` en una caja
 *   apaisada: se convierte en una franja borrosa de la mitad de la pantalla. Por eso el dato
 *   admite `portrait: true` y entonces la imagen se muestra completa con `object-contain`.
 *
 * El avance automático es opcional y **cedable**: se detiene mientras el puntero o el foco
 * están encima, cuando la ficha no está en pantalla, cuando el usuario elige una miniatura
 * (ahí tomó el control) y por completo si el sistema pide movimiento reducido. Además hay un
 * botón de pausa visible: un carrusel que se mueve solo sin forma de frenarlo es un problema
 * de accesibilidad (WCAG 2.2.2), no una función.
 */
const ProjectGallery = ({ captures, status, label, pauseLabel, playLabel, intervalMs = AUTOPLAY_MS }) => {
    const reduceMotion = useReducedMotion();
    const rootRef = useRef(null);
    const [active, setActive] = useState(0);
    /* `playingIntent` es lo que pidió el usuario; `playing` es lo que de verdad puede pasar:
       con movimiento reducido nunca hay avance automático. Derivarlo evita sincronizar estado
       con un efecto, que además dispara un render de más. */
    const [playingIntent, setPlayingIntent] = useState(true);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(true);

    const current = captures[active];
    const playing = playingIntent && !reduceMotion;
    const canAutoplay = playing && !paused && inView && captures.length > 1;

    /* Sólo avanza cuando la ficha está realmente en pantalla: tres galerías girando fuera de
       vista es trabajo de CPU y de red que nadie está mirando. Arranca en `true` y el
       observador lo corrige en su primer callback; si no hay observador, queda como está. */
    useEffect(() => {
        const node = rootRef.current;
        if (!node || !('IntersectionObserver' in window)) return undefined;
        const observer = new IntersectionObserver(
            (entries) => setInView(entries[0].isIntersecting),
            { threshold: 0.4 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!canAutoplay) return undefined;
        const id = window.setInterval(
            () => setActive((index) => (index + 1) % captures.length),
            intervalMs,
        );
        return () => window.clearInterval(id);
    }, [canAutoplay, captures.length, intervalMs]);

    const select = (index) => {
        setActive(index);
        /* Elegir a mano es tomar el control: no tiene sentido que el carrusel siga girando. */
        setPlayingIntent(false);
    };

    return (
        <div
            ref={rootRef}
            className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden bg-background lg:max-h-[560px]"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
        >
            {captures.map((capture, index) => {
                const isActive = index === active;
                /* La que no está activa espera corrida hacia su propio lado: si está antes en el
                   orden, a la izquierda. Al cambiar, cada una viaja hacia donde le toca. */
                const offset = index < active ? -18 : 18;

                return (
                    <img
                        key={capture.src}
                        src={capture.src}
                        alt={capture.alt}
                        loading="lazy"
                        decoding="async"
                        aria-hidden={isActive ? undefined : 'true'}
                        className={cn(
                            'absolute inset-0 h-full w-full will-change-transform motion-reduce:transition-none',
                            capture.portrait ? 'object-contain' : 'object-cover object-top',
                        )}
                        style={
                            reduceMotion
                                ? { opacity: isActive ? 1 : 0 }
                                : {
                                      opacity: isActive ? 1 : 0,
                                      transform: isActive
                                          ? 'translateX(0) scale(1)'
                                          : `translateX(${offset}px) scale(1.02)`,
                                      transition:
                                          'opacity 380ms cubic-bezier(0.2,0.7,0.3,1), transform 520ms cubic-bezier(0.2,0.7,0.3,1)',
                                  }
                        }
                    />
                );
            })}

            {/* Velo: la captura es una interfaz real, con zonas claras y oscuras. Casi no toca el
                centro (se mira la interfaz) y cierra abajo, donde viven el contador y las miniaturas. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/0 via-background/15 to-background/95"
            />

            {status && (
                <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-medium text-white/85 backdrop-blur-sm lg:left-9">
                    {status}
                </span>
            )}

            <div className="absolute inset-x-6 bottom-5 flex flex-wrap items-end justify-between gap-3 lg:inset-x-9">
                <div className="flex items-center gap-2">
                    <p className="font-mono text-[11px] leading-tight text-text-muted">
                        <span className="text-white/80">{current.label}</span>
                        {' · '}
                        {active + 1} / {captures.length}
                    </p>

                    {!reduceMotion && captures.length > 1 && (
                        <button
                            type="button"
                            onClick={() => setPlayingIntent((value) => !value)}
                            aria-label={playing ? pauseLabel : playLabel}
                            title={playing ? pauseLabel : playLabel}
                            className="grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-black/50 text-text-muted transition-colors hover:border-white/30 hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                            {playing ? <Pause size={11} aria-hidden="true" /> : <Play size={11} aria-hidden="true" />}
                        </button>
                    )}
                </div>

                <div role="group" aria-label={label} className="flex gap-2">
                    {captures.map((capture, index) => (
                        <button
                            key={capture.src}
                            type="button"
                            onClick={() => select(index)}
                            aria-pressed={index === active}
                            aria-label={capture.label}
                            className={cn(
                                'flex w-[74px] flex-col gap-1 rounded-lg border p-1 text-[10px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-20',
                                index === active
                                    ? 'border-primary bg-primary/10 text-primary'
                                    : 'border-white/10 bg-black/40 text-text-muted hover:border-white/25 hover:text-text',
                            )}
                        >
                            <img
                                src={capture.src}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className={cn(
                                    'h-9 w-full rounded opacity-80',
                                    capture.portrait ? 'object-contain' : 'object-cover object-top',
                                )}
                            />
                            <span className="truncate text-center leading-tight">{capture.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectGallery;
