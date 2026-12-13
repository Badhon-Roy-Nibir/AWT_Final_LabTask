interface StateBadgeProps{
    label: string,
    value: string | number;
}

export default function StatBadge({label, value}: StateBadgeProps){
    return(
        <div className="stat-badge" >
            <span className="stat-label">{label}</span>
            <strong className="stat-value" >{value}</strong>
        </div>
    );
}