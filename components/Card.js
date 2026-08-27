export default function Card({ title, subtitle, children, footer }) {
  return (
    <div className="bg-white shadow rounded-lg p-4 my-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      </div>
      <div className="mt-3">{children}</div>
      {footer && <div className="mt-3 text-sm text-gray-600">{footer}</div>}
    </div>
  );
}
