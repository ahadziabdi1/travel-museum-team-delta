import React, { useRef, useEffect } from 'react';
import { Image } from 'react-bootstrap';
import PropTypes from 'prop-types';
import { normalizeUrl } from '@/utils/normalizeUrl';

const HorizontalScrollGallery = ({ items, renderItem, className = '' }) => {
    const scrollRef = useRef();

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        let timeoutId = null;

        const handleScroll = () => {
            const scrollEnd = el.scrollWidth - el.clientWidth;

            if (el.scrollLeft >= scrollEnd) {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    el.scrollTo({ left: 0, behavior: 'smooth' });
                }, 1000);
            }
        };

        el.addEventListener('scroll', handleScroll);
        return () => {
            el.removeEventListener('scroll', handleScroll);
            clearTimeout(timeoutId);
        };
    }, []);

    return (
        <div
            ref={scrollRef}
            className={`d-flex no-scrollbar gap-3 gap-md-4 paintings-scroll-container ${className}`}
        >
            {items.map((item, idx) => (
                item.imageUrl ? (
                    <div key={`${item.id}-${idx}`} className="painting-item flex-shrink-0">
                        {renderItem ? renderItem(item) : (
                            <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                                <Image
                                    src={normalizeUrl(item.imageUrl)}
                                    alt={item.title}
                                    fluid
                                    className="w-100 h-100 object-fit-cover"
                                />
                            </div>
                        )}
                    </div>
                ) : null
            ))}

        </div>
    );
};

HorizontalScrollGallery.propTypes = {
    items: PropTypes.array.isRequired,
    renderItem: PropTypes.func,
    className: PropTypes.string,
};

export default HorizontalScrollGallery;