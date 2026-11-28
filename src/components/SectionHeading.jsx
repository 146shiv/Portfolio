const SectionHeading = ({ index, children }) => {
    return (
        <h2 className="mb-6 flex items-baseline gap-2 border-b border-accent pb-1 text-sm font-bold uppercase tracking-widest text-ink">
            <span className="text-accent">{index}.</span>
            {children}
        </h2>
    );
};

export default SectionHeading;
