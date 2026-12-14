type ChipSelectorProps = {
    chips: number[];
    selected: number;
    onSelect: (chip: number) => void;
    disabled: boolean;
};

function ChipSelector({ chips, selected, onSelect, disabled }: ChipSelectorProps) {
    return (
        <div className="chips">
            {chips.map((chip) => (
                <button
                    key={chip}
                    className={chip === selected ? "chip selected" : "chip"}
                    disabled={disabled}
                    onClick={() => onSelect(chip)}
                >
                    {chip}
                </button>
            ))}
        </div>
    );
}

export default ChipSelector;