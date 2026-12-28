import { Icon } from "@iconify/react/dist/iconify.js";

// One choice per row with an arrow, like the Works and FAQ lists.
// `hint` can return a small note shown before the arrow (e.g. a price).
const OptionRows = ({ options, value, onPick, hint = () => "" }) => (
  <div className="flex flex-col border-t border-white/20">
    {options.map((option) => {
      const selected = value === option;
      return (
        <button
          key={option}
          type="button"
          aria-pressed={selected}
          onClick={() => onPick(option)}
          className={`group flex items-center justify-between gap-4 py-4 text-start uppercase border-b border-white/20 cursor-pointer transition-colors duration-300 hover:text-white ${
            selected ? "text-white" : "text-white/70"
          }`}
        >
          <span className="text-xl leading-tight transition-transform duration-300 md:text-2xl group-hover:translate-x-2 rtl:group-hover:-translate-x-2">
            {option}
          </span>
          <span className="flex items-center gap-3 shrink-0">
            {hint(option) && (
              <span className="hidden text-xs tracking-[0.2rem] sm:inline text-white/40">
                {hint(option)}
              </span>
            )}
            <Icon
              icon={selected ? "lucide:check" : "lucide:arrow-up-right"}
              className={`size-5 transition-transform duration-300 ${
                selected ? "text-gold" : "group-hover:rotate-45"
              }`}
            />
          </span>
        </button>
      );
    })}
  </div>
);

export default OptionRows;
