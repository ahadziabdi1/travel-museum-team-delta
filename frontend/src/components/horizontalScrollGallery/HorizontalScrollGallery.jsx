import React, { useRef, useEffect } from 'react';
import { Image } from 'react-bootstrap';
import PropTypes from 'prop-types';

const HorizontalScrollGallery = ({ items, renderItem, className = '' }) => {
    const scrollRef = useRef();

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const singleWidth = 300 + 16;

        const handleScroll = () => {
            if (el.scrollLeft >= el.scrollWidth - el.clientWidth - singleWidth) {
                el.scrollLeft = 0;
            }
        };

        el.addEventListener('scroll', handleScroll);
        return () => el.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            ref={scrollRef}
            className={`d-flex no-scrollbar gap-3 gap-md-4 paintings-scroll-container ${className}`}
        >
            {items.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="painting-item flex-shrink-0">
                    {renderItem ? renderItem(item) : (
                        <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                            <Image
                                src={item.imageUrl}
                                alt={item.title}
                                fluid
                                className="w-100 h-100 object-fit-cover"
                            />
                        </div>
                    )}
                </div>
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